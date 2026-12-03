-- Release smoke test: only a temporary account is changed, and all test data is rolled back.
begin;
do $$
declare
 acct uuid := gen_random_uuid(); tok text := gen_random_uuid()::text; st jsonb;
 ids text[] := array['cocoa','wine','cider','ginger','nuts','pretz','cookie','candy'];
 costs int[] := array[4,7,5,5,6,4,6,2]; remaining int := 250; blocked boolean;
begin
 insert into public.econ_accounts(id,name,secret,balance) values(acct,'v158-release-check',sha256(convert_to(tok,'UTF8')),250);
 for i in 1..8 loop
  st := public.market_buy(acct,tok,ids[i]); remaining := remaining-costs[i];
  assert (st->>'paid')::int=costs[i] and (st->>'balance')::int=remaining, 'incorrect price or balance';
 end loop;
 assert (select count(*)=8 and sum(amount)=-39 from public.econ_ledger where account=acct), 'incorrect ledger';
 begin
  perform public.market_buy(acct,'wrong-token','cocoa');
  raise exception 'unauthorized purchase accepted';
 exception when invalid_authorization_specification then null;
 end;
 blocked := false;
 begin
  perform public.market_buy(acct,tok,'unknown');
 exception when others then
  if sqlerrm='unknown market item' then blocked:=true; else raise; end if;
 end;
 assert blocked, 'unknown item accepted';
 update public.econ_accounts set balance=0 where id=acct;
 blocked := false;
 begin
  perform public.market_buy(acct,tok,'cocoa');
 exception when others then
  if sqlerrm like 'you need $%' then blocked:=true; else raise; end if;
 end;
 assert blocked and (select count(*)=8 from public.econ_ledger where account=acct), 'insufficient funds changed ledger';
end $$;
rollback;
select 5 as passed, 0 as failed, not exists(select 1 from public.econ_accounts where name='v158-release-check') as test_wallet_rolled_back;
