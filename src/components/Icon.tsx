import {
  siClickup, siDotnet, siExpress, siJira, siFigma, siGithub, siGooglesheets, siGsap, siNextdotjs, siNodedotjs,
  siReact, siRive, siSupabase, siThreedotjs, siTrello, siTypescript, siVercel,
} from 'simple-icons';

const ICONS: Record<string, { path: string }> = {
  clickup: siClickup, jira: siJira, dotnet: siDotnet, express: siExpress, figma: siFigma, github: siGithub, googlesheets: siGooglesheets,
  gsap: siGsap, nextdotjs: siNextdotjs, nodedotjs: siNodedotjs, react: siReact, rive: siRive,
  supabase: siSupabase, threedotjs: siThreedotjs, trello: siTrello, typescript: siTypescript, vercel: siVercel,
};

export function ToolIcon({ icon, name }: { icon?: string; name: string }) {
  const i = icon ? ICONS[icon] : undefined;
  if (!i) {
    const letters = name.replace(/\[.*?\]/g, '?').replace(/[^A-Za-z0-9? ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('');
    return <span className="tool-mono" aria-hidden="true">{letters || '?'}</span>;
  }
  return (
    <svg className="tool-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d={i.path} />
    </svg>
  );
}
