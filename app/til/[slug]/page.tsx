import "../reading.css";
import { content } from "../../content.generated";
import { PageShell, type Note } from "../../site";
import Link from "next/link";
import { notFound } from "next/navigation";
const notes = content.til as readonly Note[];
export const dynamicParams = false;
export function generateStaticParams(){return notes.length ? notes.map(({slug})=>({slug})) : [{slug:"__placeholder__"}];}
export default async function NotePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const note=notes.find(item=>item.slug===slug);if(!note)return notFound();return <PageShell><article className="post wrap"><Link className="back" href="/til">← All notes</Link><p className="section-label">Today I Learned</p><h1>{note.title}</h1><div className="note-meta"><time>{note.date}</time><span>{note.time}</span></div><div className="post-body">{note.body.split("\n\n").map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></article></PageShell>}
