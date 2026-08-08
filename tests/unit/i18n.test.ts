import { describe,expect,it } from "vitest";
import { copyByLocale,rtlLocales } from "@/lib/site-content";
describe("localization",()=>{it("defines all three manual languages",()=>{expect(Object.keys(copyByLocale)).toEqual(["en","fa","ar"])});it("marks Persian and Arabic as RTL",()=>{expect(rtlLocales).toEqual(["fa","ar"])});});
