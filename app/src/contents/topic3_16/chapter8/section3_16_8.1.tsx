import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_1 } from '../figures/Figures';

export default function AdditiveAndAbelianCategories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">アーベル群や加群の圏では、射どうしを足し合わせることができ、核や余核が定まります。ホモロジー代数は、この構造だけを使って展開できます。本節では、その構造を圏の公理として取り出します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加法圏</h2>
            <p className="leading-relaxed">まず、射の足し算を備えた圏を定めます。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (前加法圏と零対象)">
                <p>各 <InlineMath math="\mathrm{Hom}(A, B)" /> がアーベル群の構造をもち、合成が双加法的である圏を<b>前加法圏（preadditive category、<InlineMath math="\mathbf{Ab}" /> 豊穣圏）</b>という。すなわち、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} g \circ (f + f') &= g \circ f + g \circ f', \\ (g + g') \circ f &= g \circ f + g' \circ f \end{aligned}" />
                <p>始対象かつ終対象である対象を<b>零対象（zero object）</b>といい、<InlineMath math="0" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (行列の圏は前加法圏)">
                <p><InlineMath math="\mathbf{Mat}_k" /> では、同じ型の行列の和が定まり、積は分配法則を満たす。対象 <InlineMath math="0" /> との間の射は空の行列だけなので、<InlineMath math="0" /> は零対象である。</p>
            </ContentBox>
            <p className="leading-relaxed">前加法圏の各射の集合には、零元 <InlineMath math="0 \colon A \to B" /> があります。双加法性から、零射との合成は零射です。次に、直積と余積を同時に表す構造を定めます。</p>

            <ContentBox type="definition" title="Definition 8.1-2 (双積と加法圏)">
                <p>前加法圏の対象 <InlineMath math="A, B" /> の<b>双積（biproduct、直和）</b>とは、対象 <InlineMath math="S" /> と射 <InlineMath math="i_1 \colon A \to S" />、<InlineMath math="i_2 \colon B \to S" />、<InlineMath math="p_1 \colon S \to A" />、<InlineMath math="p_2 \colon S \to B" /> の組で、次を満たすものである。</p>
                <BlockMath math="\begin{aligned} p_1 i_1 &= \mathrm{id}_A, \quad p_2 i_2 = \mathrm{id}_B, \\ p_2 i_1 &= 0, \quad p_1 i_2 = 0, \\ i_1 p_1 &+ i_2 p_2 = \mathrm{id}_S \end{aligned}" />
                <p><InlineMath math="S" /> を <InlineMath math="A \oplus B" /> と書く。零対象と、任意の2対象の双積をもつ前加法圏を<b>加法圏（additive category）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-2 (行列の双積)">
                <p><InlineMath math="\mathbf{Mat}_k" /> では <InlineMath math="m \oplus n = m + n" /> である。<InlineMath math="i_1" />、<InlineMath math="p_1" /> は単位行列と零行列を並べた区分行列で、5つの等式は区分行列の積の計算である。よって <InlineMath math="\mathbf{Mat}_k" /> は加法圏である。</p>
            </ContentBox>
            <p className="leading-relaxed">前加法圏では、直積と余積は自動的に一致します。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (直積と双積)">
                <p>前加法圏の対象 <InlineMath math="A, B" /> について、次の3つは同値である。</p>
                <p>(1) 直積 <InlineMath math="A \times B" /> が存在する。</p>
                <p>(2) 余積 <InlineMath math="A \sqcup B" /> が存在する。</p>
                <p>(3) 双積 <InlineMath math="A \oplus B" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(3) ならば (1)：<InlineMath math="f \colon X \to A" />、<InlineMath math="g \colon X \to B" /> に対し <InlineMath math="u = i_1 f + i_2 g" /> とおくと <InlineMath math="p_1 u = f" />、<InlineMath math="p_2 u = g" /> である。<InlineMath math="u'" /> も同じ条件を満たせば、<InlineMath math="u' = (i_1 p_1 + i_2 p_2) u' = u" /> である。よって <InlineMath math="(S, p_1, p_2)" /> は直積である。</p>
                <p>(1) ならば (3)：直積の射影を <InlineMath math="p_1, p_2" /> とし、<InlineMath math="p_1 i_1 = \mathrm{id}" />、<InlineMath math="p_2 i_1 = 0" /> となる <InlineMath math="i_1" />、同様に <InlineMath math="i_2" /> をとる。<InlineMath math="e = i_1 p_1 + i_2 p_2" /> は <InlineMath math="p_1 e = p_1" />、<InlineMath math="p_2 e = p_2" /> を満たすので、普遍性により <InlineMath math="e = \mathrm{id}" /> である。</p>
                <p>(2) と (3) の同値は、前加法圏の反対圏も前加法圏なので、双対原理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">核と余核、アーベル圏</h2>
            <p className="leading-relaxed">零射があると、方程式 <InlineMath math="f x = 0" /> の解を表す対象が定義できます。</p>

            <ContentBox type="definition" title="Definition 8.1-3 (核と余核)">
                <p>零対象をもつ前加法圏の射 <InlineMath math="f \colon A \to B" /> の<b>核（kernel）</b>とは、<InlineMath math="f" /> と <InlineMath math="0" /> の等化子 <InlineMath math="k \colon K \to A" /> である。すなわち <InlineMath math="f k = 0" /> であり、<InlineMath math="f x = 0" /> を満たす任意の <InlineMath math="x" /> が <InlineMath math="x = k u" /> とただ一通りに表される。双対に、<b>余核（cokernel）</b> <InlineMath math="c \colon B \to C" /> は <InlineMath math="f" /> と <InlineMath math="0" /> の余等化子である。<InlineMath math="K" />、<InlineMath math="C" /> を <InlineMath math="\mathrm{Ker}\, f" />、<InlineMath math="\mathrm{Coker}\, f" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-3 (加群の核と余核)">
                <p>加群の準同型 <InlineMath math="f \colon M \to N" /> の核は、部分加群 <InlineMath math="\{x \mid f(x) = 0\}" /> の包含である。余核は商への射影 <InlineMath math="N \to N / \mathrm{Im}\, f" /> である。<InlineMath math="g f = 0" /> を満たす <InlineMath math="g" /> は <InlineMath math="\mathrm{Im}\, f" /> を消すので、商をただ一通りに経由する。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<>核の普遍性。一般の場合を示した。</>}>
                <Fig8_1_1 />
            </Figure>
            <p className="leading-relaxed">核は等化子なのでモノ射、余核はエピ射です（Proposition 5.2-2 とその双対）。また <InlineMath math="f" /> がモノ射であることは、「<InlineMath math="f x = 0" /> ならば <InlineMath math="x = 0" />」と同値です。差をとれば <InlineMath math="f x = f y" /> は <InlineMath math="f(x - y) = 0" /> となるからです。加群の圏では、さらに、すべての単射がある準同型の核になります。この性質を公理にします。</p>

            <ContentBox type="definition" title="Definition 8.1-4 (アーベル圏)">
                <p>加法圏が次の条件を満たすとき、<b>アーベル圏（abelian category）</b>という。</p>
                <p>(1) すべての射が核と余核をもつ。</p>
                <p>(2) すべてのモノ射は、ある射の核である。</p>
                <p>(3) すべてのエピ射は、ある射の余核である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-4 (有限次元空間の圏)">
                <p><InlineMath math="\mathbf{FinVect}_k" /> はアーベル圏である。核と余核は有限次元の部分空間と商空間である。単射 <InlineMath math="m \colon V \to W" /> は、射影 <InlineMath math="W \to W / m(V)" /> の核であり、全射 <InlineMath math="e" /> は包含 <InlineMath math="\mathrm{Ker}\, e \to V" /> の余核である。</p>
            </ContentBox>
            <p className="leading-relaxed">公理 (2)、(3) からは、強い結論が従います。</p>

            <ContentBox type="lemma" title="Lemma 8.1-1 (モノ射と余核)">
                <p>アーベル圏では、モノ射 <InlineMath math="m" /> はその余核の核であり、エピ射 <InlineMath math="e" /> はその核の余核である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = \mathrm{ker}\, g" /> とし、<InlineMath math="c" /> を <InlineMath math="m" /> の余核とする。<InlineMath math="g m = 0" /> なので <InlineMath math="g = g' c" /> と書ける。<InlineMath math="c x = 0" /> ならば <InlineMath math="g x = g' c x = 0" /> なので、<InlineMath math="x" /> は <InlineMath math="m" /> をただ一通りに経由する。<InlineMath math="c m = 0" /> と合わせて、<InlineMath math="m" /> は <InlineMath math="c" /> の核である。エピ射については双対である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を使うと、アーベル圏では同型射の判定が簡単になり、射の分解もできます。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (像分解)">
                <p>アーベル圏について次が成り立つ。</p>
                <p>(1) モノ射かつエピ射である射は同型射である。</p>
                <p>(2) 任意の射 <InlineMath math="f" /> は、エピ射 <InlineMath math="e" /> とモノ射 <InlineMath math="m" /> により <InlineMath math="f = m e" /> と分解できる。ここで <InlineMath math="m" /> は <InlineMath math="f" /> の余核の核である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f" /> がモノ射なら、Lemma 8.1-1 により余核 <InlineMath math="c" /> の核である。<InlineMath math="f" /> がエピ射で <InlineMath math="c f = 0" /> なので <InlineMath math="c = 0" /> となる。よって <InlineMath math="c\, \mathrm{id} = 0" /> であり、<InlineMath math="\mathrm{id} = f s" /> と書ける。<InlineMath math="f s f = f" /> とモノ性から <InlineMath math="s f = \mathrm{id}" /> である。</p>
                <p>(2) <InlineMath math="c" /> を <InlineMath math="f" /> の余核、<InlineMath math="m" /> を <InlineMath math="c" /> の核とする。<InlineMath math="c f = 0" /> なので <InlineMath math="f = m e" /> と書ける。<InlineMath math="e" /> がエピ射であることを示すため、<InlineMath math="x e = 0" /> とする。<InlineMath math="k" /> を <InlineMath math="x" /> の核とすると <InlineMath math="e = k e'" /> である。<InlineMath math="m k" /> はモノ射なので、ある <InlineMath math="h" /> の核である。<InlineMath math="h f = h m k e' = 0" /> より <InlineMath math="h = h' c" /> となり、<InlineMath math="h m = h' c m = 0" /> である。よって <InlineMath math="m = m k t" /> と書け、<InlineMath math="m" /> のモノ性から <InlineMath math="k t = \mathrm{id}" /> となる。<InlineMath math="x k = 0" /> なので <InlineMath math="x = x k t = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="m" /> の定める部分対象を <InlineMath math="f" /> の<b>像（image）</b> <InlineMath math="\mathrm{Im}\, f" /> といいます。加群の場合は、通常の像への全射と包含への分解です。</p>

            <ContentBox type="remark" title="加法の構造は圏が決める">
                <p>Proposition 8.1-1 により、双積をもつ圏では、射の和を <InlineMath math="f + g = \nabla (f \oplus g) \Delta" /> のように、直積と余積の普遍性だけから書けます。ここで <InlineMath math="\Delta" /> は対角射、<InlineMath math="\nabla" /> は余対角射です。つまり加法圏の射の和は、後から追加した構造ではなく、圏そのものから定まっています。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、アーベル圏の例と、そうでない例を調べます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>前加法圏は、射の和をもち、合成が双加法的な圏である。</li>
                    <li>前加法圏では、直積、余積、双積は一致する。</li>
                    <li>アーベル圏は、核と余核をもち、モノ射は核、エピ射は余核である加法圏である。</li>
                    <li>アーベル圏の射は、エピ射とモノ射の合成に分解できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
