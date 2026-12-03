-- Prepared for the approved release only; do not apply to the live project during UI preview.
-- Prices are server-owned and econ__move checks funds atomically and writes the ledger.
create or replace function public.market_buy(p_acct uuid, p_token text, p_item text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare a public.econ_accounts; cost int; lbl text;
begin
 a := public.econ__auth(p_acct, p_token);
 case p_item
  when 'cocoa' then cost := 4; lbl := 'Hot chocolate';
  when 'wine' then cost := 7; lbl := 'Mulled wine';
  when 'cider' then cost := 5; lbl := 'Hot apple cider';
  when 'ginger' then cost := 5; lbl := 'Gingerbread';
  when 'nuts' then cost := 6; lbl := 'Roasted chestnuts';
  when 'pretz' then cost := 4; lbl := 'Pretzel';
  when 'cookie' then cost := 6; lbl := 'Cookie';
  when 'candy' then cost := 2; lbl := 'Candy cane';
  else raise exception 'unknown market item';
 end case;
 if not public.econ__move(a.id, -cost, 'shop', 'Old Town market · ' || lbl, p_item) then
  raise exception 'you need $% for this treat', cost;
 end if;
 return public.econ__state(a.id) || jsonb_build_object('item', p_item, 'paid', cost);
end $$;
revoke all on function public.market_buy(uuid, text, text) from public;
grant execute on function public.market_buy(uuid, text, text) to anon, authenticated;
