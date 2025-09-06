--
-- PostgreSQL database dump
--

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.5

-- Started on 2025-09-06 23:40:12 IST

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
-- TOC entry 224 (class 1259 OID 16454)
-- Name: hotellaundryrates; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.hotellaundryrates (
    id integer NOT NULL,
    hotel_id integer NOT NULL,
    item_id integer NOT NULL,
    price numeric(10,2) NOT NULL
);


ALTER TABLE public.hotellaundryrates OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16453)
-- Name: hotellaundryrates_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.hotellaundryrates_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.hotellaundryrates_id_seq OWNER TO postgres;

--
-- TOC entry 3785 (class 0 OID 0)
-- Dependencies: 223
-- Name: hotellaundryrates_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.hotellaundryrates_id_seq OWNED BY public.hotellaundryrates.id;


--
-- TOC entry 218 (class 1259 OID 16416)
-- Name: hotels; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.hotels (
    id integer NOT NULL,
    name character varying(150) NOT NULL,
    address text,
    contact_person character varying(100),
    phone character varying(20)
);


ALTER TABLE public.hotels OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 16415)
-- Name: hotels_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.hotels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.hotels_id_seq OWNER TO postgres;

--
-- TOC entry 3786 (class 0 OID 0)
-- Dependencies: 217
-- Name: hotels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.hotels_id_seq OWNED BY public.hotels.id;


--
-- TOC entry 228 (class 1259 OID 16494)
-- Name: laundrybillitems; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.laundrybillitems (
    id integer NOT NULL,
    bill_id integer NOT NULL,
    item_id integer NOT NULL,
    quantity integer NOT NULL,
    rate numeric(10,2) NOT NULL,
    amount numeric(12,2) GENERATED ALWAYS AS (((quantity)::numeric * rate)) STORED,
    CONSTRAINT laundrybillitems_quantity_check CHECK ((quantity > 0))
);


ALTER TABLE public.laundrybillitems OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16493)
-- Name: laundrybillitems_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.laundrybillitems_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.laundrybillitems_id_seq OWNER TO postgres;

--
-- TOC entry 3787 (class 0 OID 0)
-- Dependencies: 227
-- Name: laundrybillitems_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.laundrybillitems_id_seq OWNED BY public.laundrybillitems.id;


--
-- TOC entry 226 (class 1259 OID 16473)
-- Name: laundrybills; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.laundrybills (
    id integer NOT NULL,
    hotel_id integer NOT NULL,
    created_by integer NOT NULL,
    bill_date date DEFAULT CURRENT_DATE NOT NULL,
    total_amount numeric(12,2) DEFAULT 0,
    status character varying(20) DEFAULT 'pending'::character varying,
    CONSTRAINT laundrybills_status_check CHECK (((status)::text = ANY ((ARRAY['pending'::character varying, 'paid'::character varying, 'cancelled'::character varying])::text[])))
);


ALTER TABLE public.laundrybills OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16472)
-- Name: laundrybills_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.laundrybills_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.laundrybills_id_seq OWNER TO postgres;

--
-- TOC entry 3788 (class 0 OID 0)
-- Dependencies: 225
-- Name: laundrybills_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.laundrybills_id_seq OWNED BY public.laundrybills.id;


--
-- TOC entry 222 (class 1259 OID 16446)
-- Name: laundryitems; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.laundryitems (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    category character varying(50),
    unit character varying(20) DEFAULT 'piece'::character varying
);


ALTER TABLE public.laundryitems OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16445)
-- Name: laundryitems_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.laundryitems_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.laundryitems_id_seq OWNER TO postgres;

--
-- TOC entry 3789 (class 0 OID 0)
-- Dependencies: 221
-- Name: laundryitems_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.laundryitems_id_seq OWNED BY public.laundryitems.id;


--
-- TOC entry 220 (class 1259 OID 16427)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    hotel_id integer,
    name character varying(100) NOT NULL,
    email character varying(150),
    phone character varying(15),
    password_hash text NOT NULL,
    role character varying(20) NOT NULL,
    CONSTRAINT users_role_check CHECK (((role)::text = ANY ((ARRAY['admin'::character varying, 'employee'::character varying])::text[])))
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16426)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- TOC entry 3790 (class 0 OID 0)
-- Dependencies: 219
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- TOC entry 3586 (class 2604 OID 16457)
-- Name: hotellaundryrates id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotellaundryrates ALTER COLUMN id SET DEFAULT nextval('public.hotellaundryrates_id_seq'::regclass);


--
-- TOC entry 3582 (class 2604 OID 16419)
-- Name: hotels id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotels ALTER COLUMN id SET DEFAULT nextval('public.hotels_id_seq'::regclass);


--
-- TOC entry 3591 (class 2604 OID 16497)
-- Name: laundrybillitems id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybillitems ALTER COLUMN id SET DEFAULT nextval('public.laundrybillitems_id_seq'::regclass);


--
-- TOC entry 3587 (class 2604 OID 16476)
-- Name: laundrybills id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybills ALTER COLUMN id SET DEFAULT nextval('public.laundrybills_id_seq'::regclass);


--
-- TOC entry 3584 (class 2604 OID 16449)
-- Name: laundryitems id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundryitems ALTER COLUMN id SET DEFAULT nextval('public.laundryitems_id_seq'::regclass);


--
-- TOC entry 3583 (class 2604 OID 16430)
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- TOC entry 3775 (class 0 OID 16454)
-- Dependencies: 224
-- Data for Name: hotellaundryrates; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.hotellaundryrates (id, hotel_id, item_id, price) FROM stdin;
\.


--
-- TOC entry 3769 (class 0 OID 16416)
-- Dependencies: 218
-- Data for Name: hotels; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.hotels (id, name, address, contact_person, phone) FROM stdin;
\.


--
-- TOC entry 3779 (class 0 OID 16494)
-- Dependencies: 228
-- Data for Name: laundrybillitems; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.laundrybillitems (id, bill_id, item_id, quantity, rate) FROM stdin;
\.


--
-- TOC entry 3777 (class 0 OID 16473)
-- Dependencies: 226
-- Data for Name: laundrybills; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.laundrybills (id, hotel_id, created_by, bill_date, total_amount, status) FROM stdin;
\.


--
-- TOC entry 3773 (class 0 OID 16446)
-- Dependencies: 222
-- Data for Name: laundryitems; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.laundryitems (id, name, category, unit) FROM stdin;
\.


--
-- TOC entry 3771 (class 0 OID 16427)
-- Dependencies: 220
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, hotel_id, name, email, phone, password_hash, role) FROM stdin;
\.


--
-- TOC entry 3791 (class 0 OID 0)
-- Dependencies: 223
-- Name: hotellaundryrates_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.hotellaundryrates_id_seq', 1, false);


--
-- TOC entry 3792 (class 0 OID 0)
-- Dependencies: 217
-- Name: hotels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.hotels_id_seq', 1, false);


--
-- TOC entry 3793 (class 0 OID 0)
-- Dependencies: 227
-- Name: laundrybillitems_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.laundrybillitems_id_seq', 1, false);


--
-- TOC entry 3794 (class 0 OID 0)
-- Dependencies: 225
-- Name: laundrybills_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.laundrybills_id_seq', 1, false);


--
-- TOC entry 3795 (class 0 OID 0)
-- Dependencies: 221
-- Name: laundryitems_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.laundryitems_id_seq', 1, false);


--
-- TOC entry 3796 (class 0 OID 0)
-- Dependencies: 219
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 1, false);


--
-- TOC entry 3609 (class 2606 OID 16461)
-- Name: hotellaundryrates hotellaundryrates_hotel_id_item_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotellaundryrates
    ADD CONSTRAINT hotellaundryrates_hotel_id_item_id_key UNIQUE (hotel_id, item_id);


--
-- TOC entry 3611 (class 2606 OID 16459)
-- Name: hotellaundryrates hotellaundryrates_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotellaundryrates
    ADD CONSTRAINT hotellaundryrates_pkey PRIMARY KEY (id);


--
-- TOC entry 3597 (class 2606 OID 16425)
-- Name: hotels hotels_phone_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotels
    ADD CONSTRAINT hotels_phone_key UNIQUE (phone);


--
-- TOC entry 3599 (class 2606 OID 16423)
-- Name: hotels hotels_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotels
    ADD CONSTRAINT hotels_pkey PRIMARY KEY (id);


--
-- TOC entry 3615 (class 2606 OID 16501)
-- Name: laundrybillitems laundrybillitems_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybillitems
    ADD CONSTRAINT laundrybillitems_pkey PRIMARY KEY (id);


--
-- TOC entry 3613 (class 2606 OID 16482)
-- Name: laundrybills laundrybills_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybills
    ADD CONSTRAINT laundrybills_pkey PRIMARY KEY (id);


--
-- TOC entry 3607 (class 2606 OID 16452)
-- Name: laundryitems laundryitems_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundryitems
    ADD CONSTRAINT laundryitems_pkey PRIMARY KEY (id);


--
-- TOC entry 3601 (class 2606 OID 16437)
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- TOC entry 3603 (class 2606 OID 16439)
-- Name: users users_phone_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_phone_key UNIQUE (phone);


--
-- TOC entry 3605 (class 2606 OID 16435)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 3617 (class 2606 OID 16462)
-- Name: hotellaundryrates hotellaundryrates_hotel_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotellaundryrates
    ADD CONSTRAINT hotellaundryrates_hotel_id_fkey FOREIGN KEY (hotel_id) REFERENCES public.hotels(id);


--
-- TOC entry 3618 (class 2606 OID 16467)
-- Name: hotellaundryrates hotellaundryrates_item_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hotellaundryrates
    ADD CONSTRAINT hotellaundryrates_item_id_fkey FOREIGN KEY (item_id) REFERENCES public.laundryitems(id);


--
-- TOC entry 3621 (class 2606 OID 16502)
-- Name: laundrybillitems laundrybillitems_bill_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybillitems
    ADD CONSTRAINT laundrybillitems_bill_id_fkey FOREIGN KEY (bill_id) REFERENCES public.laundrybills(id) ON DELETE CASCADE;


--
-- TOC entry 3622 (class 2606 OID 16507)
-- Name: laundrybillitems laundrybillitems_item_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybillitems
    ADD CONSTRAINT laundrybillitems_item_id_fkey FOREIGN KEY (item_id) REFERENCES public.laundryitems(id);


--
-- TOC entry 3619 (class 2606 OID 16488)
-- Name: laundrybills laundrybills_created_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybills
    ADD CONSTRAINT laundrybills_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.users(id);


--
-- TOC entry 3620 (class 2606 OID 16483)
-- Name: laundrybills laundrybills_hotel_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.laundrybills
    ADD CONSTRAINT laundrybills_hotel_id_fkey FOREIGN KEY (hotel_id) REFERENCES public.hotels(id);


--
-- TOC entry 3616 (class 2606 OID 16440)
-- Name: users users_hotel_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_hotel_id_fkey FOREIGN KEY (hotel_id) REFERENCES public.hotels(id);


-- Completed on 2025-09-06 23:40:12 IST

--
-- PostgreSQL database dump complete
--

