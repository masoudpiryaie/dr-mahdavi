"use client";
import { startTransition, useState, type MouseEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
export function PendingLink({href,children,className=""}:{href:string;children:ReactNode;className?:string}){const router=useRouter();const [pending,setPending]=useState(false);function click(event:MouseEvent<HTMLAnchorElement>){if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();setPending(true);startTransition(()=>router.push(href));}return <a href={href} onClick={click} className={className} aria-busy={pending}>{children}{pending&&<LoaderCircle size={14} className="spinner" aria-hidden/>}</a>}
