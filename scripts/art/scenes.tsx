import type { ReactNode } from "react";

import { at, Box, Shade } from "@/components/dev/Art";
import { CELL, DARK, Floor, Left, PALE, Path, Pic, T, Top } from "@/components/dev/BentoArt";

/*
 * The drawings only the docs have. They use the website's blocks, so both sites look like one: solid pieces at one angle, quiet blue,
 * violet and white, no shadows. Each one shows how a part works, not only what it is called.
 */
type Spot = [number, number, number];
const VIOLET = { top: "#ece5ff", left: "#a994ee", right: "#5b46ac" };
const MID = { top: "var(--a-53648f)", left: "var(--a-2f3d6e)", right: "var(--a-1b2447)" };
const NAVY = "#141a33", SAY = "var(--a-8f9bbd)", BRIGHT = "var(--a-dfe7ff)", WIRE = "var(--a-f8faff)";
const Dot = ({ p, r = 3.5, fill = WIRE }: { p: Spot; r?: number; fill?: string }) => { const [x, y] = at(...p); return <circle cx={x} cy={y} r={r} fill={fill} />; };
/** A word lying on the floor along the front of a piece. */
const Name = ({ p, children, fill = SAY, size = 13 }: { p: Spot; children: ReactNode; fill?: string; size?: number }) => <Left p={p}><T x={0} y={12} size={size} fill={fill}>{children}</T></Left>;
const Tick = ({ p, c = "#3558c8" }: { p: Spot; c?: string }) => <Top p={p}><path d="M0 0h8v-16" fill="none" stroke={c} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></Top>;
const View = ({ box, label, children }: { box: string; label: string; children: (id: string) => ReactNode }) => <Pic whole box={box} label={label}>{children}</Pic>;

/** A request on its way: the app, the key, who is asking, the rule, the rows. */
export function RequestPath() {
  const stops = ["Your app", "Key", "Person", "Rule", "Rows"], step = 118;
  return (
    <View box="-300 -185 600 370" label="A request goes from your app past the key, the person and the rule, and reaches the rows">
      {() => (
        <>
          <Floor n={12} />
          <Path d={[[-2 * step, 0, 14], [2 * step, 0, 14]]} stroke={WIRE} w={1.5} />
          {stops.map((n, i) => {
            const x = (i - 2) * step, gate = i > 0 && i < 4;
            return (
              <g key={n}>
                <Box x={x - 40} y={-40} w={80} d={80} h={12} c={gate ? DARK : MID} edge="rgb(var(--art-line)/0.18)" />
                {gate ? <><Box x={x - 7} y={-36} z={12} w={14} d={16} h={70} c={i === 3 ? VIOLET : CELL} /><Box x={x - 7} y={20} z={12} w={14} d={16} h={70} c={i === 3 ? VIOLET : CELL} /><Box x={x - 7} y={-36} z={82} w={14} d={72} h={14} c={i === 3 ? VIOLET : MID} /></>
                  : i === 0 ? <><Box x={x - 26} y={-32} z={12} w={52} d={64} h={7} c={PALE} /><Top p={[x - 17, -14, 19]}>{[0, 13, 26].map((y) => <rect key={y} y={y} width={y ? 34 : 20} height="5" rx="2" fill={y ? "#a9bbea" : "#3558c8"} />)}</Top></>
                    : [0, 1, 2].map((r) => <Box key={r} x={x - 32} y={-34 + r * 24} z={12} w={64} d={18} h={r === 1 ? 20 : 6} c={r === 1 ? PALE : CELL} />)}
                <Name p={[x - 38, 40, -6]} fill={i === 3 ? BRIGHT : SAY}>{n}</Name>
              </g>
            );
          })}
          {[-1.5, -0.5, 0.5, 1.5].map((i) => <Dot key={i} p={[i * step, 0, 14]} />)}
        </>
      )}
    </View>
  );
}

/** A table where only Ada's rows stand up. */
export function OwnRows() {
  const people = ["Ada", "Bola", "Ada", "Chi", "Tunde", "Ada"], w = 260, rh = 30, gap = 6, oy = -((rh + gap) * 6) / 2;
  return (
    <View box="-300 -180 640 380" label="A table of six orders. The three that belong to Ada are lifted out, the others stay down">
      {() => (
        <>
          <Floor n={12} />
          <Box x={-180} y={oy - 8} w={w + 16} d={(rh + gap) * 6 + 10} h={12} c={DARK} edge="rgb(var(--art-line)/0.18)" />
          {people.map((n, i) => {
            const own = n === "Ada", y = oy + i * (rh + gap), z = 12, h = own ? 22 : 5;
            return (
              <g key={i}>
                <Box x={-172} y={y} z={z} w={w} d={rh} h={h} c={own ? PALE : CELL} />
                <Top p={[-160, y + 20, z + h]}><T x={0} y={0} size={13} fill={own ? NAVY : SAY}>{n}</T><T x={236} y={0} size={12} anchor="end" fill={own ? NAVY : SAY} code>{`order ${1001 + i}`}</T></Top>
              </g>
            );
          })}
          <Path d={[[104, 0, 14], [172, 0, 14]]} stroke={WIRE} w={1.5} /><Dot p={[104, 0, 14]} /><Dot p={[172, 0, 14]} />
          <Box x={172} y={-44} w={104} d={88} h={12} c={VIOLET} />
          <Top p={[184, -14, 12]}><T x={0} y={0} size={12} fill="#4b3a92">Signed in as</T><T x={0} y={24} size={21} fill="#1d1546">Ada</T></Top>
        </>
      )}
    </View>
  );
}

/** Several ways in, one person out. */
export function WaysIn() {
  const ways = ["Password", "Passkey", "Email link", "Google", "GitHub"], step = 52;
  return (
    <View box="-330 -185 640 370" label="Password, passkey, email link, Google and GitHub all lead to one signed-in person">
      {() => (
        <>
          <Floor n={12} />
          {ways.map((n, i) => {
            const y = (i - 2) * step;
            return (
              <g key={n}>
                <Path d={[[-60, y, 6], [-8, y, 6], [-8, 0, 6], [70, 0, 6]]} stroke="var(--a-7488c4)" />
                <Box x={-200} y={y - 20} w={140} d={40} h={i === 1 ? 30 : 16} c={i === 1 ? PALE : CELL} />
                <Top p={[-188, y + 6, i === 1 ? 30 : 16]}><T x={0} y={0} size={14.5} fill={i === 1 ? NAVY : BRIGHT}>{n}</T></Top>
              </g>
            );
          })}
          <Dot p={[-8, 0, 6]} /><Dot p={[70, 0, 6]} />
          <Box x={70} y={-62} w={124} d={124} h={20} c={VIOLET} />
          <Top p={[132, -10, 20]}><circle r="15" fill="#5b46ac" /><path d="M-27 45c2-19 13-26 27-26s25 7 27 26z" fill="#5b46ac" /></Top>
          <Name p={[78, 62, 16]} fill="#1d1546" size={12}>One session</Name>
        </>
      )}
    </View>
  );
}

/** Messages in from others, messages out to others. */
export function BothWays() {
  const ins = ["Stripe", "Paystack", "GitHub"], outs = ["Warehouse", "Accounting", "Slack"], step = 74;
  return (
    <View box="-350 -200 700 400" label="Stripe, Paystack and GitHub send messages in. Pawabase sends messages out to a warehouse, accounting and Slack">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor n={13} />
          {[ins, outs].map((side, s) => side.map((n, i) => {
            const y = (i - 1) * step, x = s ? 160 : -270;
            const wire: Spot[] = s ? [[52, y * 0.5, 6], [100, y * 0.5, 6], [100, y, 6], [160, y, 6]] : [[-160, y, 6], [-100, y, 6], [-100, y * 0.5, 6], [-52, y * 0.5, 6]];
            return <g key={n}><Path d={wire} stroke="var(--a-7488c4)" /><Dot p={wire[s ? 3 : 0]} />{!s && <Box x={-270} y={y - 25} w={110} d={50} h={16} c={CELL} />}{s === 1 && <Box x={x} y={y - 25} w={118} d={50} h={16} c={i === 0 ? PALE : CELL} />}<Top p={[x + 14, y + 6, 16]}><T x={0} y={0} size={15} fill={s && i === 0 ? NAVY : BRIGHT}>{n}</T></Top></g>;
          }))}
          <Box x={-52} y={-60} w={104} d={120} h={62} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Tick p={[-10, 14, 62]} c="#2c2160" />
          <Left p={[-42, 60, 40]}><T x={0} y={0} size={12.5} fill="#1d1546">checked</T></Left>
        </>
      )}
    </View>
  );
}

/** An assistant that asks before the call it cannot take back. */
export function AskFirst() {
  const calls: [string, boolean][] = [["create_table", false], ["create_policy", false], ["list_runs", false], ["delete_table", true]];
  return (
    <View box="-330 -205 680 410" label="An assistant calls four tools. Three run at once, and deleting a table waits for your yes">
      {() => (
        <>
          <Floor n={13} />
          <Box x={-250} y={-62} w={124} d={124} h={20} c={VIOLET} />
          <Top p={[-188, 0, 20]}><path d="M0-32C4-9 9-4 32 0 9 4 4 9 0 32-4 9-9 4-32 0-9-4-4-9 0-32z" fill="#5b46ac" /></Top>
          <Name p={[-242, 62, 16]} fill="#1d1546">Your agent</Name>
          {calls.map(([n, ask], i) => {
            const y = (i - 1.5) * 70;
            return (
              <g key={n}>
                <Path d={[[-126, 0, 6], [-82, 0, 6], [-82, y, 6], [-34, y, 6]]} stroke="var(--a-7488c4)" />
                <Box x={-34} y={y - 22} w={170} d={44} h={ask ? 34 : 12} c={ask ? PALE : CELL} />
                <Top p={[-20, y + 6, ask ? 34 : 12]}><T x={0} y={0} size={14} code fill={ask ? NAVY : BRIGHT}>{n}</T></Top>
                {ask ? <><Path d={[[136, y, 6], [178, y, 6]]} stroke={WIRE} dash="3 4" /><Box x={178} y={y - 26} w={86} d={52} h={14} c={VIOLET} /><Top p={[192, y + 6, 14]}><T x={0} y={0} size={14} fill="#1d1546">Yes?</T></Top></>
                  : <Tick p={[108, y + 7, 12]} c="#8fb2ff" />}
              </g>
            );
          })}
          <Dot p={[-82, 0, 6]} />
        </>
      )}
    </View>
  );
}

/** An organisation: one floor, its teams on it, people in the teams. */
export function Teams() {
  const teams: [string, number, number, number][] = [["Design", -138, -88, 3], ["Sales", 14, -88, 2], ["Support", -138, 26, 2], ["Finance", 14, 26, 1]];
  return (
    <View box="-300 -185 600 370" label="An organisation with four teams, and the people in each">
      {() => (
        <>
          <Floor n={11} />
          <Box x={-160} y={-112} w={320} d={236} h={14} c={DARK} edge="rgb(var(--art-line)/0.18)" />
          <Name p={[-148, 124, 10]} fill={BRIGHT}>Acme</Name>
          {teams.map(([n, x, y, k], t) => (
            <g key={n}>
              <Box x={x} y={y} z={14} w={124} d={80} h={8} c={CELL} />
              {Array.from({ length: k }, (_, i) => <Box key={i} x={x + 12 + i * 34} y={y + 14} z={22} w={24} d={24} h={t === 0 && i === 0 ? 46 : 24} c={t === 0 && i === 0 ? VIOLET : PALE} />)}
              <Top p={[x + 12, y + 66, 22]}><T x={0} y={0} size={14} fill={BRIGHT}>{n}</T></Top>
            </g>
          ))}
        </>
      )}
    </View>
  );
}

/** A month with every Monday standing up. */
export function EveryMonday() {
  const s = 40, g = 6, ox = -((s + g) * 7) / 2, oy = -((s + g) * 4) / 2;
  return (
    <View box="-310 -150 620 330" label="A calendar where every Monday at nine is raised">
      {() => (
        <>
          <Floor n={11} />
          <Box x={ox - 8} y={oy - 8} w={(s + g) * 7 + 10} d={(s + g) * 4 + 10} h={10} c={DARK} edge="rgb(var(--art-line)/0.18)" />
          {Array.from({ length: 28 }, (_, i) => {
            const c = i % 7, r = Math.floor(i / 7), on = c === 0, h = on ? 30 : 5, x = ox + c * (s + g), y = oy + r * (s + g);
            return <g key={i}><Box x={x} y={y} z={10} w={s} d={s} h={h} c={on ? (r === 1 ? VIOLET : PALE) : CELL} /><Top p={[x + s / 2, y + 26, 10 + h]}><T x={0} y={0} size={14} anchor="middle" fill={on ? NAVY : SAY}>{i + 1}</T></Top></g>;
          })}
          <Name p={[ox - 2, oy + (s + g) * 4 + 2, 6]} fill={BRIGHT}>Mondays, 9:00</Name>
        </>
      )}
    </View>
  );
}

/** One letter written once, and the same letter filled in for three people. */
export function Letters() {
  const sheet = (x: number, y: number, z: number, who: string, hot = false) => (
    <g>
      <Box x={x} y={y} z={z} w={104} d={128} h={6} c={hot ? VIOLET : PALE} />
      <Top p={[x + 13, y + 24, z + 6]}>
        <T x={0} y={0} size={13} fill={NAVY} code={hot}>{who}</T>
        {[16, 28, 40].map((l, i) => <rect key={l} y={l} width={[78, 70, 48][i]} height="4" rx="2" fill={hot ? "#a994ee" : "#b9c8f2"} />)}
        <rect y="60" width="46" height="18" rx="4" fill={hot ? "#5b46ac" : "#3558c8"} />
      </Top>
    </g>
  );
  return (
    <View box="-340 -190 680 380" label="One template, filled in with three names and sent to three people">
      {() => (
        <>
          <Floor n={12} />
          {[-1, 0, 1].map((i) => <Path key={i} d={[[-96, 0, 6], [-30, 0, 6], [-30, i * 146, 6], [40, i * 146, 6]]} stroke="var(--a-7488c4)" />)}
          <Dot p={[-30, 0, 6]} />
          <Box x={-212} y={-76} w={128} d={152} h={12} c={DARK} edge="rgb(var(--art-line)/0.18)" />{sheet(-200, -64, 12, "Hi {{ name }}", true)}
          {["Hi Ada", "Hi Bola", "Hi Chi"].map((n, i) => <g key={n}>{sheet(40, (i - 1) * 146 - 64, 0, n)}</g>)}
        </>
      )}
    </View>
  );
}

/** Your server: Pawabase and Postgres, with a disk each, behind one address. */
export function YourServer() {
  return (
    <View box="-330 -190 660 370" label="One server holding Pawabase, Postgres and a folder for files, reached at one address">
      {(id) => (
        <>
          <defs><Shade id={`${id}l`} from="#cfbfff" to="#6b54c0" /><Shade id={`${id}r`} from="#7c66cd" to="var(--a-33266d)" /></defs>
          <Floor n={12} />
          <Box x={-120} y={-110} w={300} d={220} h={16} c={DARK} edge="rgb(var(--art-line)/0.18)" />
          <Name p={[-108, 110, 12]} fill={BRIGHT}>Your server</Name>
          <Path d={[[-262, 0, 16], [-90, 0, 16]]} stroke={WIRE} w={1.5} /><Dot p={[-262, 0, 16]} />
          <Path d={[[10, -40, 17], [60, -40, 17]]} stroke={WIRE} w={1.5} /><Path d={[[10, 50, 17], [60, 50, 17]]} stroke={WIRE} w={1.5} />
          {[[-86, "Postgres"], [14, "Files"]].map(([y, n], i) => <g key={n}><Box x={60} y={y as number} z={16} w={100} d={78} h={i ? 26 : 44} c={i ? CELL : PALE} /><Top p={[72, (y as number) + 46, 16 + (i ? 26 : 44)]}><T x={0} y={0} size={14.5} fill={i ? BRIGHT : NAVY}>{n}</T></Top></g>)}
          <Box x={-96} y={-78} z={16} w={106} d={164} h={70} c={{ top: "#ece5ff", left: `url(#${id}l)`, right: `url(#${id}r)` }} />
          <Top p={[-84, 10, 86]}><T x={0} y={0} size={16} fill="#1d1546">Pawabase</T></Top>
          <Name p={[-300, 8, 10]} size={12.5}>api.example.com</Name>
        </>
      )}
    </View>
  );
}
