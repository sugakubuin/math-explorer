import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_3_1, Fig8_3_2 } from '../figures/Figures';

export default function ExactSequencesAndSnakeLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">アーベル圏では、射の像と、次の射の核を比較できます。この比較を表すのが完全系列です。本節では完全系列を定義し、ホモロジー代数の基本的な道具である蛇の補題を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全系列</h2>
            <p className="leading-relaxed">合成が零である2つの射 <InlineMath math="A \xrightarrow{f} B \xrightarrow{g} C" /> を考えます。<InlineMath math="g f = 0" /> ならば、<InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="\mathrm{Ker}\, g" /> に含まれます。両者が一致する場合が重要です。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (完全系列)">
                <p>アーベル圏の列 <InlineMath math="A \xrightarrow{f} B \xrightarrow{g} C" /> が <InlineMath math="B" /> で<b>完全（exact）</b>であるとは、<InlineMath math="g f = 0" /> であり、<InlineMath math="\mathrm{Im}\, f" /> から <InlineMath math="\mathrm{Ker}\, g" /> への自然なモノ射が同型射であることをいう。加群の圏では、次の等式と同じである。</p>
                <BlockMath math="\mathrm{Im}\, f = \mathrm{Ker}\, g" />
                <p>すべての中間の対象で完全な列を<b>完全系列（exact sequence）</b>という。次の形の完全系列を<b>短完全系列（short exact sequence）</b>という。</p>
                <BlockMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (整数の短完全系列)">
                <p><InlineMath math="0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}/2 \to 0" /> は短完全系列である。2倍写像は単射で、射影は全射であり、射影の核は偶数全体、すなわち2倍写像の像である。短完全系列であることは、<InlineMath math="f" /> がモノ射、<InlineMath math="g" /> がエピ射で、<InlineMath math="B" /> で完全であることと同じである。</p>
            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<>短完全系列。一般の場合を示した。</>}>
                <Fig8_3_1 />
            </Figure>
            <p className="leading-relaxed">関手が完全系列をどこまで保つかは、重要な性質です。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (hom の左完全性)">
                <p>左 <InlineMath math="R" /> 加群の完全系列 <InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C" /> と加群 <InlineMath math="M" /> に対し、次の列は完全である。</p>
                <BlockMath math="\begin{aligned} 0 &\to \mathrm{Hom}(M, A) \xrightarrow{f_{\ast}} \mathrm{Hom}(M, B) \\ &\xrightarrow{g_{\ast}} \mathrm{Hom}(M, C) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全性の仮定は、<InlineMath math="f" /> が <InlineMath math="g" /> の核であることを意味する。<InlineMath math="f" /> がモノ射なので <InlineMath math="f_{\ast}" /> は単射である。<InlineMath math="g_{\ast} x = g x = 0" /> ならば、核の普遍性により <InlineMath math="x = f u" /> と書けるので、<InlineMath math="x \in \mathrm{Im}\, f_{\ast}" /> である。逆の包含は <InlineMath math="g f = 0" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質は、hom 関手が極限（核）を保存すること（Theorem 5.4-1）の現れです。右端まで完全性が保たれるとは限りません。</p>

            <ContentBox type="example" title="Example 8.3-2 (全射が保たれない例)">
                <p>Example 8.3-1 の列に <InlineMath math="\mathrm{Hom}(\mathbb{Z}/2, -)" /> を施す。<InlineMath math="\mathrm{Hom}(\mathbb{Z}/2, \mathbb{Z}) = 0" /> であり、<InlineMath math="\mathrm{Hom}(\mathbb{Z}/2, \mathbb{Z}/2) \cong \mathbb{Z}/2" /> である。したがって <InlineMath math="g_{\ast} \colon 0 \to \mathbb{Z}/2" /> は全射でない。このずれを測るのが Ext 関手である（ホモロジー代数）。</p>
            </ContentBox>
            <p className="leading-relaxed">短完全系列を短完全系列に移す加法的な関手を<b>完全関手（exact functor）</b>といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">蛇の補題</h2>
            <p className="leading-relaxed">2つの完全系列の間に射があるとき、核と余核が1本の完全系列につながります。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (蛇の補題)">
                <p>アーベル圏の可換図式で、2つの行がそれぞれ完全であるとする。</p>
                <BlockMath math="\begin{CD} @. A @>{f}>> B @>{g}>> C @>>> 0 \\ @. @V{\alpha}VV @V{\beta}VV @V{\gamma}VV @. \\ 0 @>>> A' @>>{f'}> B' @>>{g'}> C' @. \end{CD}" />
                <p>このとき、<b>連結射（connecting morphism）</b> <InlineMath math="\delta" /> があって、次の列が完全になる。</p>
                <BlockMath math="\begin{aligned} &\mathrm{Ker}\, \alpha \to \mathrm{Ker}\, \beta \to \mathrm{Ker}\, \gamma \xrightarrow{\delta} \\ &\mathrm{Coker}\, \alpha \to \mathrm{Coker}\, \beta \to \mathrm{Coker}\, \gamma \end{aligned}" />
                <p>さらに、<InlineMath math="f" /> がモノ射ならば左端の射はモノ射であり、<InlineMath math="g'" /> がエピ射ならば右端の射はエピ射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>加群の圏の場合を示す。一般の場合は、後の備考で述べる埋め込み定理により、この場合に帰着する。<InlineMath math="\beta f = f' \alpha" />、<InlineMath math="\gamma g = g' \beta" /> から、<InlineMath math="f, g, f', g'" /> は核と余核の間の準同型を誘導する。</p>
                <p><InlineMath math="\delta" /> の構成。<InlineMath math="c \in \mathrm{Ker}\, \gamma" /> に対し、<InlineMath math="g b = c" /> となる <InlineMath math="b" /> をとる。<InlineMath math="g' \beta b = \gamma c = 0" /> なので、<InlineMath math="f' a' = \beta b" /> となる <InlineMath math="a'" /> がただ1つある。<InlineMath math="\delta c = [a']" /> とする。<InlineMath math="b" /> を <InlineMath math="b + f a" /> に替えると <InlineMath math="a'" /> は <InlineMath math="a' + \alpha a" /> に替わるので、類 <InlineMath math="[a']" /> は変わらない。持ち上げは和とスカラー倍に沿って選べるので、<InlineMath math="\delta" /> は準同型である。</p>
                <p><InlineMath math="\mathrm{Ker}\, \beta" /> での完全性。<InlineMath math="g f = 0" /> である。<InlineMath math="b \in \mathrm{Ker}\, \beta" />、<InlineMath math="g b = 0" /> ならば <InlineMath math="b = f a" /> で、<InlineMath math="f' \alpha a = \beta b = 0" /> より <InlineMath math="\alpha a = 0" /> である。</p>
                <p><InlineMath math="\mathrm{Ker}\, \gamma" /> での完全性。<InlineMath math="b \in \mathrm{Ker}\, \beta" /> ならば <InlineMath math="\delta(g b) = 0" /> である。逆に <InlineMath math="\delta c = 0" /> なら <InlineMath math="a' = \alpha a" /> と書け、<InlineMath math="b - f a \in \mathrm{Ker}\, \beta" /> かつ <InlineMath math="g(b - f a) = c" /> である。</p>
                <p><InlineMath math="\mathrm{Coker}\, \alpha" /> での完全性。<InlineMath math="[f' a'] = [\beta b] = 0" /> より合成は零である。逆に <InlineMath math="f' a' = \beta b" /> なら、<InlineMath math="c = g b" /> は <InlineMath math="\mathrm{Ker}\, \gamma" /> に属し、<InlineMath math="\delta c = [a']" /> である。</p>
                <p><InlineMath math="\mathrm{Coker}\, \beta" /> での完全性。<InlineMath math="g' f' = 0" /> である。<InlineMath math="g' b' = \gamma c" /> ならば、<InlineMath math="g b = c" /> となる <InlineMath math="b" /> をとると <InlineMath math="g'(b' - \beta b) = 0" /> である。よって <InlineMath math="b' - \beta b = f' a'" /> となり、<InlineMath math="[b'] = [f' a']" /> である。</p>
                <p>最後の主張は、<InlineMath math="f" /> が単射ならばその制限も単射であり、<InlineMath math="g'" /> が全射ならば誘導写像も全射であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 8.3-2" caption={<>蛇の補題の図式と連結射。</>}>
                <Fig8_3_2 />
            </Figure>
            <p className="leading-relaxed">連結射の定義は、「持ち上げて、下へ送り、また引き戻す」という蛇のような道順をたどります。実際に計算してみます。</p>

            <ContentBox type="example" title="Example 8.3-3 (連結射の計算)">
                <p>2つの行をともに <InlineMath math="0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}/2 \to 0" /> とし、縦の射をすべて2倍とする。<InlineMath math="\gamma = 0" /> なので <InlineMath math="\mathrm{Ker}\, \gamma = \mathbb{Z}/2" /> である。<InlineMath math="c = 1" /> を <InlineMath math="b = 1" /> に持ち上げると <InlineMath math="\beta b = 2 = f'(1)" /> なので、<InlineMath math="\delta(1) = [1]" /> である。<InlineMath math="\mathrm{Ker}\, \beta = 0" />、<InlineMath math="\mathrm{Coker}\, \alpha = \mathbb{Z}/2" /> であり、<InlineMath math="\delta" /> は同型射になる。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、加群で示した結果を一般のアーベル圏へ移す根拠を述べます。</p>

            <ContentBox type="remark" title="一般のアーベル圏と埋め込み定理">
                <p>フレイド＝ミッチェルの埋め込み定理は、小さいアーベル圏には、ある環の加群の圏への充満忠実な完全関手があることを主張します。与えられた図式は、核と余核について閉じた小さい部分圏に含まれるので、加群の元を追う議論で得た結論を、もとの圏に持ち帰れます。埋め込み定理の証明は本コースの範囲を超えるので、ここでは引用にとどめます。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、蛇の補題を使って、ホモロジーの長完全系列を構成します。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完全系列は、各対象で像と次の射の核が一致する列である。</li>
                    <li>hom 関手は左完全だが、右完全とは限らない。</li>
                    <li>蛇の補題は、核と余核を連結射でつなぐ完全系列を与える。</li>
                    <li>連結射は、持ち上げと引き戻しで定まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
