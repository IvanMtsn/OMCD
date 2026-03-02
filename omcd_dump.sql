--
-- PostgreSQL database dump
--

\restrict dtZDDX2YA3MNZZcTg1PiukSM1ivrxev5RpyQ8x3QlDjsHEskutcHQxhnrUFptrV

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: crime; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.crime (
    cid integer NOT NULL,
    pid integer NOT NULL,
    crimecategory character varying(255)
);


ALTER TABLE public.crime OWNER TO postgres;

--
-- Name: crime_cid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.crime_cid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.crime_cid_seq OWNER TO postgres;

--
-- Name: crime_cid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.crime_cid_seq OWNED BY public.crime.cid;


--
-- Name: criminals; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.criminals (
    pid integer NOT NULL,
    img character varying(500),
    name character varying(255) NOT NULL,
    birthyear smallint,
    description text,
    voiceclip character varying(500)
);


ALTER TABLE public.criminals OWNER TO postgres;

--
-- Name: criminals_pid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.criminals_pid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.criminals_pid_seq OWNER TO postgres;

--
-- Name: criminals_pid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.criminals_pid_seq OWNED BY public.criminals.pid;


--
-- Name: crime cid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.crime ALTER COLUMN cid SET DEFAULT nextval('public.crime_cid_seq'::regclass);


--
-- Name: criminals pid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.criminals ALTER COLUMN pid SET DEFAULT nextval('public.criminals_pid_seq'::regclass);


--
-- Data for Name: crime; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.crime (cid, pid, crimecategory) FROM stdin;
1	1	Bank Robbery
3	3	Grand Theft Auto
4	4	Drug Related Crime
\.


--
-- Data for Name: criminals; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.criminals (pid, img, name, birthyear, description, voiceclip) FROM stdin;
1	/images/criminals/bubu.png	Max Bubu	1992	Notorious for robbing 33 banks in the Vae region.	/audio/bubu.mp3
3	/images/criminals/beri.png	Eri Beri	2003	Notorious for stealing lots of cars all across mars.	/audio/beri.mp3
4	/images/criminals/maxim.png	Sebastian Maxim	2000	Known for redistributing several drugs	/audio/maxim.mp3
\.


--
-- Name: crime_cid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.crime_cid_seq', 8, true);


--
-- Name: criminals_pid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.criminals_pid_seq', 8, true);


--
-- Name: crime crime_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.crime
    ADD CONSTRAINT crime_pkey PRIMARY KEY (cid);


--
-- Name: criminals criminals_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.criminals
    ADD CONSTRAINT criminals_pkey PRIMARY KEY (pid);


--
-- Name: crime fk_criminal; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.crime
    ADD CONSTRAINT fk_criminal FOREIGN KEY (pid) REFERENCES public.criminals(pid);


--
-- PostgreSQL database dump complete
--

\unrestrict dtZDDX2YA3MNZZcTg1PiukSM1ivrxev5RpyQ8x3QlDjsHEskutcHQxhnrUFptrV

