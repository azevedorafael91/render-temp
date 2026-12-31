import React from "react";
import { Composition, Still } from "remotion";
import { Quiz, Dados } from "./Quiz";
import { Short, montarShort, Thumb } from "./Extras";
import catalogoJson from "./data/catalogo.json";
import { FatoOuFake, FatoShort, FatoThumb, FatoThumbAB, DadosFato, CenaFato, TextosFato } from "./formatos/FatoOuFake";
import testeFato from "./data/teste-fato.json";
import fato013 from "./data/fato-013.json";
import fato029 from "./data/fato-029.json";
import { NaoDiga, NaoDigaShort, NaoDigaThumb, CenaND, TextosND } from "./formatos/NaoDiga";
import naodiga014 from "./data/naodiga-014.json";
import { Detetive, DetetiveShort, DetetiveThumb, CenaDet, TextosDet } from "./formatos/Detetive";
import detetive016 from "./data/detetive-016.json";
import detetive045 from "./data/detetive-045.json";
import { DetetiveClaro, DetetiveClaroShort, DetetiveClaroThumb, ThumbClaro } from "./formatos/DetetiveClaro";
import { Jogador, JogadorShort, JogadorThumb, CenaJ, TextosJ } from "./formatos/Jogador";
import jogador015 from "./data/jogador-015.json";
import { Natal, NatalShort, NatalThumb, NatalThumbLetras, CenaNatal, TextosNatal, TemaNatal, ThumbNatalLetras } from "./formatos/Natal";
import natal017 from "./data/natal-017.json";
import natal021 from "./data/natal-021.json";
import { Bandeiras100, Bandeiras100Short, Bandeiras100Thumb, CenaB, TextosB } from "./formatos/Bandeiras100";
import bandeiras018 from "./data/bandeiras100-018.json";
import { SemVogais, SemVogaisShort, SemVogaisThumb, CenaS, TextosS, ThumbSProps } from "./formatos/SemVogais";
import semvogais022 from "./data/semvogais-022.json";
import semvogais024 from "./data/semvogais-024.json";
import semvogais023 from "./data/semvogais-023.json";
import semvogais027 from "./data/semvogais-027.json";
import semvogais031 from "./data/semvogais-031.json";
import semvogais032 from "./data/semvogais-032.json";
import semvogais033 from "./data/semvogais-033.json";
import semvogais034 from "./data/semvogais-034.json";
import semvogais035 from "./data/semvogais-035.json";
import semvogais046 from "./data/semvogais-046.json";
import semvogais048 from "./data/semvogais-048.json";
import semvogais050 from "./data/semvogais-050.json";
import { AcheEmoji, AcheEmojiShort, AcheEmojiThumb, CenaA, TextosA, ThumbAProps } from "./formatos/AcheEmoji";
import acheemoji025 from "./data/acheemoji-025.json";
import { Presente, PresenteShort, PresenteThumb, CenaPresente, TextosPresente, ThumbPProps } from "./formatos/Presente";
import presente019 from "./data/presente-019.json";
type IdiomaP = { lang: string; ritmo?: number; total: number; cenas: CenaPresente[]; shorts: { total: number; cenas: CenaPresente[]; gancho: string }[]; textos: TextosPresente };
type VideoP = { id: string; fps: number; musica: string; cenarios: Record<string, string>; thumbs: Record<"pt" | "en", ThumbPProps[]>; pt: IdiomaP; en: IdiomaP };
const PRESENTES = [presente019] as unknown as VideoP[];
import { Musicas, MusicasThumbAB, DadosMu } from "./formatos/Musicas";
import musicas036 from "./data/musicas-036.json";
import { ShortTeste, DadosT } from "./formatos/ShortsTeste";
import testesT01 from "./data/testes-t01.json";
import { ThumbAB, ThumbABProps } from "./formatos/ThumbAB";
import { ThumbDesafio, ThumbDesafioProps } from "./formatos/ThumbDesafio";
import thumbsDesafio from "./data/thumbs-desafio.json";
import thumbsAB from "./data/thumbs-ab.json";
import { MaisOuMenos, MaisOuMenosShort, MaisOuMenosThumb, CenaM, TextosM, ThumbMProps } from "./formatos/MaisOuMenos";
import maisoumenos026 from "./data/maisoumenos-026.json";
// Vídeos do formato "maisoumenos" (gerados por scripts/preparar-maisoumenos.mjs); miniaturas A/B/C: V<id>-<L>-Thumb (A), -ThumbB, -ThumbC
type IdiomaM = { lang: string; total: number; cenas: CenaM[]; shorts: { total: number; cenas: CenaM[]; gancho: string }[]; textos: TextosM };
type VideoM = { id: string; fps: number; musica: string; thumbs: Record<"pt" | "en", ThumbMProps[]>; pt: IdiomaM; en: IdiomaM };
const MAISOUMENOS = [maisoumenos026] as unknown as VideoM[];

import { ColoqueEmOrdem, ColoqueEmOrdemShort, ColoqueEmOrdemThumb, CenaO, TextosO, ThumbOProps } from "./formatos/ColoqueEmOrdem";
import coloqueemordem028 from "./data/coloqueemordem-028.json";
// Vídeos do formato "coloqueemordem" (gerados por scripts/preparar-coloqueemordem.mjs); miniaturas A/B/C: V<id>-<L>-Thumb (A), -ThumbB, -ThumbC
type IdiomaO = { lang: string; total: number; cenas: CenaO[]; shorts: { total: number; cenas: CenaO[]; gancho: string }[]; textos: TextosO };
type VideoO = { id: string; fps: number; musica: string; thumbs: Record<"pt" | "en", ThumbOProps[]>; pt: IdiomaO; en: IdiomaO };
const COLOQUE = [coloqueemordem028] as unknown as VideoO[];

import { Alfabeto, AlfabetoShort, AlfabetoThumb, CenaAlf, TextosAlf, ThumbAlfProps } from "./formatos/Alfabeto";
import { Diga, DigaShort, DadosDiga, CenaDiga } from "./formatos/Diga";
import diga047 from "./data/diga-047.json";
import { Batida, BatidaShort, BatidaThumb, DadosBatida } from "./formatos/Batida";
import batida049 from "./data/batida-049.json";
import alfabeto020 from "./data/alfabeto-020.json";
// Vídeos do formato "alfabeto" (gerados por scripts/preparar-alfabeto.mjs); miniaturas: V<id>-<L>-Thumb (A), -ThumbB...
type IdiomaAlf = { lang: string; total: number; cenas: CenaAlf[]; shorts: { total: number; cenas: CenaAlf[]; gancho: string }[]; textos: TextosAlf };
type VideoAlf = { id: string; fps: number; musica: string; thumbs: Record<"pt" | "en", ThumbAlfProps[]>; pt: IdiomaAlf; en: IdiomaAlf };
// Vídeos do formato "diga" (scripts/preparar-diga.mjs), só PT; miniaturas em thumbs-desafio.json
const DIGAS = [diga047] as unknown as { id: string; fps: number; musica: string; pt: { total: number; cenas: CenaDiga[]; shorts: { total: number; cenas: CenaDiga[] }[] } }[];
const ALFABETOS = [alfabeto020] as unknown as VideoAlf[];

import { Contorno, ContornoShort, ContornoThumb, CenaC, TextosC, ThumbCProps, Forma } from "./formatos/Contorno";
import contorno030 from "./data/contorno-030.json";
// Vídeos do formato "contorno" (gerados por scripts/preparar-contorno.mjs); miniaturas A/B/C: V<id>-<L>-Thumb (A), -ThumbB, -ThumbC
type IdiomaC = { lang: string; total: number; cenas: CenaC[]; shorts: { total: number; cenas: CenaC[]; gancho: string }[]; textos: TextosC };
type VideoC = { id: string; fps: number; musica: string; contornos: Record<string, Forma>; thumbs: Record<"pt" | "en", (Omit<ThumbCProps, "d" | "bbox"> & { iso: string })[]>; pt: IdiomaC; en: IdiomaC };
const CONTORNOS = [contorno030] as unknown as VideoC[];

// Vídeos do formato "jogador pelo clube e país" (gerados por scripts/preparar-jogador.mjs)
type IdiomaJ = { lang: string; total: number; cenas: CenaJ[]; shorts: { total: number; cenas: CenaJ[]; gancho: string }[]; textos: TextosJ };
type VideoJ = { id: string; fps: number; musica: string; pt: IdiomaJ; en: IdiomaJ };
const JOGADORES = [jogador015] as unknown as VideoJ[];
const THUMB_J = { pt: { faixa: "JOGADOR QUE JÁ JOGOU…", linha: "99% ERRAM!" }, en: { faixa: "GUESS THE PLAYER…", linha: "99% FAIL!" } };

// Vídeos do formato "bandeiras100" (gerados por scripts/preparar-bandeiras100.mjs)
type IdiomaB = { lang: string; total: number; cenas: CenaB[]; shorts: { total: number; cenas: CenaB[]; gancho: string }[]; textos: TextosB };
type VideoB = { id: string; fps: number; musica: string; pt: IdiomaB; en: IdiomaB };
const BANDEIRAS100 = [bandeiras018] as unknown as VideoB[];
const THUMB_B = {
  pt: { selo: "99% ERRAM!", linha1: "100", linha2: "BANDEIRAS", pergunta: "ACERTA TODAS?", bandeiras: ["flags-hd/bt.svg", "flags-hd/br.svg", "flags-hd/ki.svg"] },
  en: { selo: "99% FAIL!", linha1: "100", linha2: "FLAGS", pergunta: "CAN YOU GET THEM ALL?", bandeiras: ["flags-hd/bt.svg", "flags-hd/us.svg", "flags-hd/ki.svg"] },
};

// Vídeos do formato "semvogais" (gerados por scripts/preparar-semvogais.mjs); miniaturas A/B/C: V<id>-<L>-Thumb (A), -ThumbB, -ThumbC
type IdiomaS = { lang: string; total: number; cenas: CenaS[]; shorts: { total: number; cenas: CenaS[]; gancho: string }[]; textos: TextosS };
type VideoS = { id: string; fps: number; musica: string; cor?: [string, string]; thumbs: Record<"pt" | "en", ThumbSProps[]>; pt: IdiomaS; en: IdiomaS };
const SEMVOGAIS = [semvogais022, semvogais023, semvogais024, semvogais027, semvogais031, semvogais032, semvogais033, semvogais034, semvogais035, semvogais046, semvogais048, semvogais050] as unknown as VideoS[];

// Vídeos do formato "acheemoji" (gerados por scripts/preparar-acheemoji.mjs); miniaturas A/B/C: V<id>-<L>-Thumb (A), -ThumbB, -ThumbC
type IdiomaA = { lang: string; total: number; cenas: CenaA[]; shorts: { total: number; cenas: CenaA[]; gancho: string }[]; textos: TextosA };
type VideoA = { id: string; fps: number; musica: string; cor?: [string, string]; thumbs: Record<"pt" | "en", ThumbAProps[]>; pt: IdiomaA; en: IdiomaA };
const ACHEEMOJI = [acheemoji025] as unknown as VideoA[];

// Vídeos do formato "natal" (gerados por scripts/preparar-natal.mjs)
type IdiomaNatal = { lang: string; total: number; cenas: CenaNatal[]; shorts: { total: number; cenas: CenaNatal[]; gancho: string }[]; textos: TextosNatal };
type VideoNatal = { id: string; fps: number; musica: string; cenarios: Record<string, string>; tema?: Partial<TemaNatal>;
  thumbs?: Record<"pt" | "en", Omit<ThumbNatalLetras, "lang">[]>; pt: IdiomaNatal; en: IdiomaNatal };
const NATAIS = [natal017, natal021] as unknown as VideoNatal[];
const THUMB_NATAL = { pt: { selo: "🎄 DESAFIO DE NATAL", linha1: "QUEM GANHA", linha2: "NA SUA CASA?" }, en: { selo: "🎄 CHRISTMAS CHALLENGE", linha1: "WHO WINS", linha2: "AT YOUR HOUSE?" } };

// Vídeos do formato "detetive" (gerados por scripts/preparar-detetive.mjs)
type IdiomaDet = { lang: string; total: number; cenas: CenaDet[]; shorts: { total: number; cenas: CenaDet[]; gancho: string }[]; textos: TextosDet };
type ThumbDetDef = { modelo: "caso" | "falas" | "grade"; caso?: number; casos?: number[]; pergunta?: string[]; baloes?: string[]; rotulos?: string[]; selo?: string[] };
type VideoDet = { id: string; fps: number; musica: string; visual?: string; idiomas?: ("pt" | "en")[]; thumbs?: Record<string, ThumbDetDef[]>; pt: IdiomaDet; en: IdiomaDet };
const DETETIVES = [detetive016, detetive045] as unknown as VideoDet[];
const THUMB_DET: Record<string, { pt: { pergunta: string; selo: string }; en: { pergunta: string; selo: string } }> = {
  "016": { pt: { pergunta: "QUEM ESTRAGOU O BOLO?", selo: "SÓ 1 EM 10 RESOLVE!" }, en: { pergunta: "WHO RUINED THE CAKE?", selo: "ONLY 1 IN 10 SOLVE IT!" } },
};

// Vídeos do formato "Não Diga o Mesmo Que Eu" (gerados por scripts/preparar-naodiga.mjs)
type IdiomaND = { lang: string; total: number; cenas: CenaND[]; shorts: { total: number; cenas: CenaND[]; gancho: string }[]; textos: TextosND };
type VideoND = { id: string; fps: number; musica: string; pt: IdiomaND; en: IdiomaND };
const NAODIGA = [naodiga014] as unknown as VideoND[];
const THUMB_ND = {
  pt: { selo: "SÓ 3% VENCEM!", linha1: "NÃO DIGA", linha2: "O MESMO QUE EU!", exemplo: "Diga uma fruta vermelha…", resposta: "MORANGO", img: "emoji/1f353.svg" },
  en: { selo: "ONLY 3% WIN!", linha1: "DON'T SAY", linha2: "WHAT I SAY!", exemplo: "Name a red fruit…", resposta: "STRAWBERRY", img: "emoji/1f353.svg" },
};

// Cada vídeo do catálogo (gerado por scripts/preparar.mjs) vira automaticamente:
// V{id}-PT, V{id}-EN, V{id}-{PT|EN}-Short{n} e V{id}-{PT|EN}-Thumb
type ThumbCfg = { exemplo: string; titulo: string; selo: string; dica: string };
type Entrada = {
  id: string; pasta: string; pt: Dados; en: Dados;
  shorts: [number, number, string, string][];
  thumb: { pt: ThumbCfg; en: ThumbCfg };
};
const catalogo = catalogoJson as unknown as Entrada[];

// Vídeos do formato "Fato ou Fake" (gerados por scripts/preparar-fato.mjs): mesmos nomes de composição.
type IdiomaFato = { lang: string; total: number; cenas: CenaFato[]; shorts: { total: number; cenas: CenaFato[]; gancho: string }[]; textos: TextosFato };
type VideoFato = { id: string; fps: number; musica: string; pt: IdiomaFato; en: IdiomaFato };
const FATOS = [fato013, fato029] as unknown as VideoFato[];
// Texto da miniatura principal (molde de letras) por vídeo, já que cada "Fato ou Fake" tem exemplo próprio.
const THUMB_FATO: Record<string, { pt: { selo: string; linha1: string; linha2: string; exemplo: string; img: string }; en: { selo: string; linha1: string; linha2: string; exemplo: string; img: string } }> = {
  "013": {
    pt: { selo: "99% ERRAM!", linha1: "FATO", linha2: "ou FAKE?", exemplo: "Polvo tem 3 corações?", img: "emoji/1f419.svg" },
    en: { selo: "99% FAIL!", linha1: "FACT", linha2: "or FAKE?", exemplo: "Octopus has 3 hearts?", img: "emoji/1f419.svg" },
  },
  "029": {
    pt: { selo: "99% ERRAM!", linha1: "QUIZ", linha2: "DO ANO", exemplo: "Espanha foi campeã da Copa?", img: "emoji/1f3c6.svg" },
    en: { selo: "99% FAIL!", linha1: "YEAR", linha2: "QUIZ", exemplo: "Spain won the World Cup?", img: "emoji/1f3c6.svg" },
  },
};
// Perguntas das miniaturas A/B (ThumbB/ThumbC) por vídeo.
type ThumbFatoAB = { selo: string; pergunta: string; emojis: string[]; pose: "desconfiado" | "surpreso"; fundo: "amarelo" | "lab"; rotulos: [string, string] };
const THUMB_FATO_AB: Record<string, { b: { pt: ThumbFatoAB; en: ThumbFatoAB }; c: { pt: ThumbFatoAB; en: ThumbFatoAB } }> = {
  "013": {
    b: {
      pt: { selo: "99% ERRAM!", pergunta: "Tubarão é mais velho que árvore?", emojis: ["1f988", "1f333"], pose: "desconfiado", fundo: "amarelo", rotulos: ["FATO", "FAKE"] },
      en: { selo: "99% FAIL!", pergunta: "Sharks older than trees?", emojis: ["1f988", "1f333"], pose: "desconfiado", fundo: "amarelo", rotulos: ["FACT", "FAKE"] },
    },
    c: {
      pt: { selo: "SÓ 1% ACERTA!", pergunta: "O sangue é azul nas veias?", emojis: ["1fa78"], pose: "surpreso", fundo: "lab", rotulos: ["FATO", "FAKE"] },
      en: { selo: "ONLY 1% GET IT!", pergunta: "Is blood blue in your veins?", emojis: ["1fa78"], pose: "surpreso", fundo: "lab", rotulos: ["FACT", "FAKE"] },
    },
  },
  "029": {
    b: {
      pt: { selo: "99% ERRAM!", pergunta: "Brasil teve ouro inédito no Inverno?", emojis: ["1f947", "26f7-fe0f"], pose: "surpreso", fundo: "amarelo", rotulos: ["FATO", "FAKE"] },
      en: { selo: "99% FAIL!", pergunta: "Did Brazil win Winter gold?", emojis: ["1f947", "26f7-fe0f"], pose: "surpreso", fundo: "amarelo", rotulos: ["FACT", "FAKE"] },
    },
    c: {
      pt: { selo: "SÓ 1% ACERTA!", pergunta: "GTA 6 saiu também pra PC?", emojis: ["1f3ae"], pose: "desconfiado", fundo: "lab", rotulos: ["FATO", "FAKE"] },
      en: { selo: "ONLY 1% GET IT!", pergunta: "Did GTA 6 launch on PC too?", emojis: ["1f3ae"], pose: "desconfiado", fundo: "lab", rotulos: ["FACT", "FAKE"] },
    },
  },
};

export const RemotionRoot: React.FC = () => {
  const tf = testeFato as unknown as DadosFato;
  return (
    <>
      <Composition id="Teste-FatoOuFake" component={FatoOuFake} durationInFrames={tf.total} fps={tf.fps} width={1920} height={1080} defaultProps={{ dados: tf }} />
      {FATOS.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos, lang };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={FatoOuFake} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={FatoShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                <Still id={`V${v.id}-${L}-Thumb`} component={FatoThumb} width={1280} height={720} defaultProps={{ lang, ...THUMB_FATO[v.id][lang] }} />
                <Still id={`V${v.id}-${L}-ThumbB`} component={FatoThumbAB} width={1280} height={720} defaultProps={THUMB_FATO_AB[v.id].b[lang]} />
                <Still id={`V${v.id}-${L}-ThumbC`} component={FatoThumbAB} width={1280} height={720} defaultProps={THUMB_FATO_AB[v.id].c[lang]} />
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {DETETIVES.map((v) => (
        <React.Fragment key={v.id}>
          {(v.idiomas ?? (["pt", "en"] as const)).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos };
            const caso1 = d.cenas.find((c) => c.tipo === "caso")!;
            if (v.visual === "claro") {
              // visual claro (045+): 3 miniaturas de modelos diferentes (Thumb, ThumbB, ThumbC)
              const casos = d.cenas.filter((c) => c.tipo === "caso");
              const thumbs = (v.thumbs?.[lang] ?? [{ modelo: "caso", caso: 1 }]).map((t) => (t.modelo === "grade"
                ? { modelo: "grade", casos: t.casos!.map((n) => casos[n - 1]), rotulos: t.rotulos!, selo: t.selo! }
                : { ...t, caso: casos[t.caso! - 1] }) as ThumbClaro);
              return (
                <React.Fragment key={lang}>
                  <Composition id={`V${v.id}-${L}`} component={DetetiveClaro} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                    defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                  {d.shorts.map((s, i) => (
                    <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={DetetiveClaroShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                      defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                  ))}
                  {thumbs.map((t, i) => (
                    <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={DetetiveClaroThumb} width={1280} height={720} defaultProps={{ t }} />
                  ))}
                </React.Fragment>
              );
            }
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Detetive} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={DetetiveShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                <Still id={`V${v.id}-${L}-Thumb`} component={DetetiveThumb} width={1280} height={720}
                  defaultProps={{ imagem: caso1.imagem!, posX: caso1.posX!, nomes: caso1.suspeitos!, ...THUMB_DET[v.id][lang] }} />
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {JOGADORES.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos, lang };
            const capa = d.cenas.find((c) => c.tipo === "item" && c.foto)!;
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Jogador} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={JogadorShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                <Still id={`V${v.id}-${L}-Thumb`} component={JogadorThumb} width={1280} height={720}
                  defaultProps={{ ...THUMB_J[lang], bandeira: capa.bandeira!, clubes: capa.clubes!, foto: capa.foto!, lang }} />
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {/* miniaturas do teste A/B dos longos antigos: AB-<id>-A / AB-<id>-B */}
      {Object.entries(thumbsAB as Record<string, Record<string, ThumbABProps>>).flatMap(([id, vs]) => Object.entries(vs).map(([k, p]) => (
        <Still key={`${id}${k}`} id={`AB-${id}-${k}`} component={ThumbAB} width={1280} height={720} defaultProps={p} />
      )))}
      {/* miniaturas "desafio gigante" do teste A/B: DG-<id>-B / DG-<id>-C */}
      {Object.entries(thumbsDesafio as unknown as Record<string, Record<string, ThumbDesafioProps>>).flatMap(([id, vs]) => Object.entries(vs).map(([k, p]) => (
        <Still key={`dg${id}${k}`} id={`DG-${id}-${k}`} component={ThumbDesafio} width={1280} height={720} defaultProps={p} />
      )))}
      {BANDEIRAS100.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Bandeiras100} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={Bandeiras100Short} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                <Still id={`V${v.id}-${L}-Thumb`} component={Bandeiras100Thumb} width={1280} height={720} defaultProps={THUMB_B[lang]} />
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {MAISOUMENOS.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={MaisOuMenos} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={MaisOuMenosShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs[lang].map((p, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={MaisOuMenosThumb} width={1280} height={720} defaultProps={p} />
                ))}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {([batida049] as unknown as { id: string; fps: number; pt: DadosBatida & { total: number; shorts: (DadosBatida & { total: number })[] } }[]).map((v) => (
        <React.Fragment key={`batida${v.id}`}>
          <Composition id={`V${v.id}-PT`} component={Batida} durationInFrames={v.pt.total} fps={v.fps} width={1920} height={1080} defaultProps={{ dados: { cenas: v.pt.cenas, audios: v.pt.audios } as DadosBatida }} />
          {v.pt.shorts.map((s, i) => (
            <Composition key={i} id={`V${v.id}-PT-Short${i + 1}`} component={BatidaShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920} defaultProps={{ dados: { cenas: s.cenas, audios: s.audios } as DadosBatida }} />
          ))}
          {(["A", "B", "C"] as const).map((x) => <Still key={x} id={`V${v.id}-PT-Thumb${x}`} component={BatidaThumb} width={1280} height={720} defaultProps={{ v: x }} />)}
        </React.Fragment>
      ))}
      {DIGAS.map((v) => (
        <React.Fragment key={`diga${v.id}`}>
          <Composition id={`V${v.id}-PT`} component={Diga} durationInFrames={v.pt.total} fps={v.fps} width={1920} height={1080} defaultProps={{ dados: { musica: v.musica, cenas: v.pt.cenas } as DadosDiga }} />
          {v.pt.shorts.map((s, i) => (
            <Composition key={i} id={`V${v.id}-PT-Short${i + 1}`} component={DigaShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920} defaultProps={{ dados: { musica: v.musica, cenas: s.cenas } as DadosDiga }} />
          ))}
        </React.Fragment>
      ))}
      {ALFABETOS.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos, lang };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Alfabeto} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={AlfabetoShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs[lang].map((p, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={AlfabetoThumb} width={1280} height={720} defaultProps={p} />
                ))}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {COLOQUE.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={ColoqueEmOrdem} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={ColoqueEmOrdemShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs[lang].map((p, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={ColoqueEmOrdemThumb} width={1280} height={720} defaultProps={p} />
                ))}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {CONTORNOS.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos, contornos: v.contornos };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Contorno} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={ContornoShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs[lang].map((p, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={ContornoThumb} width={1280} height={720}
                    defaultProps={{ ...p, ...v.contornos[p.iso] } as ThumbCProps} />
                ))}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {testesT01.shorts.map((s, i) => (
        <Composition key={i} id={`Tt01-Short${i + 1}`} component={ShortTeste} durationInFrames={s.total} fps={testesT01.fps} width={1080} height={1920}
          defaultProps={{ dados: { ...s, musica: testesT01.musica } as unknown as DadosT }} />
      ))}
      {SEMVOGAIS.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).filter((l) => v[l]).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, cor: v.cor, textos: d.textos };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={SemVogais} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={SemVogaisShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs[lang].map((p, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={SemVogaisThumb} width={1280} height={720} defaultProps={p} />
                ))}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {ACHEEMOJI.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, cor: v.cor, textos: d.textos };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={AcheEmoji} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={AcheEmojiShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs[lang].map((p, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={AcheEmojiThumb} width={1280} height={720} defaultProps={p} />
                ))}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {NATAIS.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, cenarios: v.cenarios, textos: d.textos, tema: v.tema };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Natal} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={NatalShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs ? v.thumbs[lang].map((t, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${["", "B", "C"][i]}`} component={NatalThumbLetras} width={1280} height={720} defaultProps={{ ...t, lang }} />
                )) : <Still id={`V${v.id}-${L}-Thumb`} component={NatalThumb} width={1280} height={720} defaultProps={THUMB_NATAL[lang]} />}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {NAODIGA.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, textos: d.textos, lang };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={NaoDiga} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={NaoDigaShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                <Still id={`V${v.id}-${L}-Thumb`} component={NaoDigaThumb} width={1280} height={720} defaultProps={THUMB_ND[lang]} />
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {catalogo.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang];
            const L = lang.toUpperCase();
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Quiz} durationInFrames={d.total} fps={d.fps} width={1920} height={1080} defaultProps={{ dados: d }} />
                {v.shorts.map(([inicio, quantidade, gpt, gen], i) => {
                  const gancho = lang === "pt" ? gpt : gen;
                  return (
                    <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={Short}
                      durationInFrames={montarShort({ dados: d, inicio, quantidade, gancho, indice: i }).total}
                      fps={d.fps} width={1080} height={1920} defaultProps={{ dados: d, inicio, quantidade, gancho, indice: i }} />
                  );
                })}
                <Still id={`V${v.id}-${L}-Thumb`} component={Thumb} width={1280} height={720} defaultProps={{ lang, ...v.thumb[lang] }} />
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {PRESENTES.map((v) => (
        <React.Fragment key={v.id}>
          {(["pt", "en"] as const).map((lang) => {
            const d = v[lang], L = lang.toUpperCase();
            const base = { fps: v.fps, musica: v.musica, cenarios: v.cenarios, ritmo: d.ritmo, textos: d.textos };
            return (
              <React.Fragment key={lang}>
                <Composition id={`V${v.id}-${L}`} component={Presente} durationInFrames={d.total} fps={v.fps} width={1920} height={1080}
                  defaultProps={{ dados: { ...base, total: d.total, cenas: d.cenas } }} />
                {d.shorts.map((s, i) => (
                  <Composition key={i} id={`V${v.id}-${L}-Short${i + 1}`} component={PresenteShort} durationInFrames={s.total} fps={v.fps} width={1080} height={1920}
                    defaultProps={{ dados: { ...base, total: s.total, cenas: s.cenas } }} />
                ))}
                {v.thumbs[lang].map((p, i) => (
                  <Still key={`t${i}`} id={`V${v.id}-${L}-Thumb${i ? String.fromCharCode(65 + i) : ""}`} component={PresenteThumb} width={1280} height={720} defaultProps={{ ...p, lang }} />
                ))}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
      {/* 036: música do TikTok (formato "musicas") */}
      <Composition id="V036-PT" component={Musicas} durationInFrames={musicas036.total} fps={musicas036.fps} width={1920} height={1080} defaultProps={{ dados: musicas036 as unknown as DadosMu }} />
      {musicas036.shorts.map((s, i) => (
        <Composition key={i} id={`V036-PT-Short${i + 1}`} component={Musicas} durationInFrames={s.total} fps={musicas036.fps} width={1080} height={1920} defaultProps={{ dados: { ...musicas036, cenas: s.cenas } as unknown as DadosMu }} />
      ))}
      <Still id="V036-PT-Thumb" component={MusicasThumbAB} width={1280} height={720} defaultProps={{ pistas: musicas036.thumb, modelo: "A" as const }} />
      <Still id="V036-PT-ThumbB" component={MusicasThumbAB} width={1280} height={720} defaultProps={{ pistas: musicas036.thumb, modelo: "B" as const }} />
      <Still id="V036-PT-ThumbC" component={MusicasThumbAB} width={1280} height={720} defaultProps={{ pistas: musicas036.thumb, modelo: "C" as const }} />
    </>
  );
};
