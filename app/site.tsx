"use client";
import {useEffect,useState}from"react";
import { content } from "./content.generated";
export const projects=content.projects;
export const notes=content.til;
export function Header({light,toggle}:{light:boolean;toggle:()=>void}){return <header className="nav wrap"><a className="wordmark" href="/">arvind<span>.dev</span></a><nav><a href="/">Home</a><a href="/projects">Projects</a><a href="/til">TIL</a><a href="/art">Art</a></nav><button className="theme-toggle" onClick={toggle}>{light?"Dark":"Light"}</button></header>};export function Footer(){return <footer className="wrap"><p>© 2026 Arvind Ajay Bharadwaj</p><a href="#top">Top ↑</a></footer>};export function PageShell({children}:{children:React.ReactNode}){const[light,setLight]=useState(false);useEffect(()=>setLight(localStorage.getItem("arvind-theme")==="light"),[]);const toggle=()=>setLight(value=>{localStorage.setItem("arvind-theme",value?"dark":"light");return !value});return <main className={light?"site light":"site"} id="top"><Header light={light} toggle={toggle}/>{children}<Footer/></main>}
