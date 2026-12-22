"use client";
import { useMemo, useState } from "react";
import { categories, entries, type Category } from "./directory-data";

const regions = [
  ["Africa", /africa|nigeria|ghana|kenya|ethiopia/i],
  ["Europe & UK", /europe|\buk\b/i],
  ["North America", /\bus\b|usa|north america/i],
  ["Latin America", /latin america/i],
  ["Global / international", /global|international|lmics|emerging markets|developing countries|eligible countries/i],
] as const;
const healthThemes = [
  ["Cancer prevention & screening", /cervical|breast|screening|hpv|cancer|prevention/i],
  ["Diagnostics & research", /diagnostic|imaging|research|evidence|testing/i],
  ["Reproductive & menstrual health", /reproductive|menstrual|fertility|sexual health|srhr/i],
  ["Maternal health", /maternal|pregnancy|newborn/i],
  ["Menopause & chronic care", /menopause|chronic|mental health|ncd/i],
  ["Access & delivery", /access|navigation|delivery|implementation|care pathway/i],
  ["Investment & funding", /invest|philanthropy|funding|capital|grant/i],
  ["Innovation & accelerator support", /innovation|accelerator|validation|network/i],
] as const;
const normalize = (value:string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function DirectoryExplorer(){
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("");
  const [region,setRegion]=useState("");
  const [theme,setTheme]=useState("");
  const filtered=useMemo(()=>{
    const regionRule=regions.find(([label])=>label===region)?.[1];
    const themeRule=healthThemes.find(([label])=>label===theme)?.[1];
    return entries.filter(entry=>{
      const searchable=normalize([entry.name, entry.geography, entry.focus, categories[entry.category], ...entry.themes].join(" "));
      const terms=normalize(query.trim()).split(/\s+/).filter(Boolean);
      return terms.every(term=>searchable.includes(term)) && (!category||entry.category===category) && (!regionRule||regionRule.test(entry.geography)) && (!themeRule||themeRule.test(entry.themes.join(" ")));
    });
  },[query,category,region,theme]);
  const inputClass="mt-2 min-h-12 w-full rounded-xl border border-teal-900/20 bg-white px-3 py-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-700";
  return <section id="directory" className="scroll-mt-32" aria-labelledby="directory-heading">
    <h2 id="directory-heading" className="font-display text-3xl font-semibold text-[#073e40] sm:text-4xl">Explore the ecosystem</h2>
    <div className="mt-6 rounded-2xl border border-teal-900/10 bg-white p-5 sm:p-7">
      <label className="block font-semibold text-teal-950" htmlFor="directory-search">Search organisations, countries or themes</label>
      <input id="directory-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Ghana, HPV, venture capital" className={inputClass}/>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="font-semibold text-teal-950">Category<select className={inputClass} value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{Object.entries(categories).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
        <label className="font-semibold text-teal-950">Geography<select className={inputClass} value={region} onChange={e=>setRegion(e.target.value)}><option value="">All geographies</option>{regions.map(([label])=><option key={label}>{label}</option>)}</select></label>
        <label className="font-semibold text-teal-950">Theme<select className={inputClass} value={theme} onChange={e=>setTheme(e.target.value)}><option value="">All themes</option>{healthThemes.map(([label])=><option key={label}>{label}</option>)}</select></label>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p role="status" aria-live="polite" className="font-semibold text-teal-950">{filtered.length} of {entries.length} organisations and programmes</p><button type="button" onClick={()=>{setQuery("");setCategory("");setRegion("");setTheme("");}} className="rounded-lg border border-teal-900/20 px-4 py-2 font-semibold text-teal-800 hover:bg-teal-50">Reset filters</button></div>
    </div>
    {filtered.length===0 && <p className="mt-6 rounded-xl bg-white p-6 text-slate-700">No matching listings. Try a different search or clear the filters.</p>}
    {(Object.keys(categories) as Category[]).map(key=>{
      const group=filtered.filter(entry=>entry.category===key);
      if(!group.length)return null;
      return <section key={key} className="mt-10" aria-labelledby={"category-"+key}>
        <h3 id={"category-"+key} className="font-display text-2xl font-semibold text-[#073e40]">{categories[key]} <span className="text-base font-normal text-slate-600">({group.length})</span></h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{group.map(entry=><li id={entry.id} key={entry.id} className="scroll-mt-32 rounded-2xl border border-teal-900/10 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-teal-700">{entry.geography}</p><h4 className="mt-2 text-xl font-bold text-teal-950">{entry.name}</h4>
          <p className="mt-3 leading-7 text-slate-700">{entry.focus}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Themes">{entry.themes.map(tag=><li key={tag} className="rounded-full bg-[#e7f3ef] px-3 py-1 text-sm text-teal-900">{tag}</li>)}</ul>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-teal-900/10 pt-4">{entry.sources.map(source=><a key={source.url} href={source.url} className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-950" aria-label={entry.name+": "+source.label}>{source.label} ↗</a>)}</div>
        </li>)}</ul>
      </section>
    })}
  </section>;
}
