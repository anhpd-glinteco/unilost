begin;
set local lock_timeout = '2s';

-- Keep in sync with lib/vietnamese-search.ts. These are read-only derived
-- search fields; the original text, RLS, and existing grants are unchanged.
create function public.fold_vietnamese_search(value text)
returns text
language sql immutable strict parallel safe
set search_path = ''
as $$
  select translate(normalize(value, NFD), U&'\0110\0111\0300\0301\0302\0303\0306\0309\031B\0323', 'Dd');
$$;

alter table public.posts
  add column search_title text generated always as (public.fold_vietnamese_search(title)) stored,
  add column search_description text generated always as (public.fold_vietnamese_search(description)) stored,
  add column search_location text generated always as (public.fold_vietnamese_search(location)) stored;

commit;
