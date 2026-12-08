create table public.enquiries (reference text primary key,created_at timestamptz not null default now(),name text not null,email text not null,phone text,model text,type text not null,message text,consent boolean not null,customer_email_sent boolean not null default false,admin_notified boolean not null default false);
alter table public.enquiries enable row level security;
create table public.enquiry_limits (key text primary key,window_start timestamptz not null,attempts integer not null);
alter table public.enquiry_limits enable row level security;
create function public.consume_enquiry_limit(p_key text) returns boolean language plpgsql security invoker set search_path=public as $$ declare n integer; begin insert into enquiry_limits as t(key,window_start,attempts) values(p_key,now(),1) on conflict(key) do update set attempts=case when t.window_start < now()-interval '1 hour' then 1 else t.attempts+1 end,window_start=case when t.window_start < now()-interval '1 hour' then now() else t.window_start end returning attempts into n; return n<=5; end; $$;
revoke all on function public.consume_enquiry_limit(text) from public,anon,authenticated;
grant execute on function public.consume_enquiry_limit(text) to service_role;
