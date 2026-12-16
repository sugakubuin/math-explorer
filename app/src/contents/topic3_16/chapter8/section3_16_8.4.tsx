import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function TowardHomologicalAlgebra() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">完全系列は、像と核がぴったり一致する列でした。合成が零であるが完全とは限らない列では、そのずれ自体が重要な情報になります。これがホモロジーです。本節では、鎖複体とホモロジーを定義し、圏論と各分野のつながりを見ます。以下の議論は加群の圏で行います。一般のアーベル圏へは、§8.3 の備考の埋め込み定理により移せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鎖複体とホモロジー</h2>
            <p className="leading-relaxed">図形の境界には境界がない、という幾何学の事実を代数にしたものが、次の定義です。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (鎖複体とホモロジー)">
                <p>アーベル圏の<b>鎖複体（chain complex）</b> <InlineMath math="C = (C_n, d_n)" /> とは、射の列 <InlineMath math="d_n \colon C_n \to C_{n-1}" />（<InlineMath math="n \in \mathbb{Z}" />）で、すべての <InlineMath math="n" /> について次を満たすものである。</p>
                <BlockMath math="d_n \circ d_{n+1} = 0" />
                <p><InlineMath math="d_n" /> を<b>境界作用素（boundary operator、微分 differential）</b>という。<InlineMath math="Z_n = \mathrm{Ker}\, d_n" /> の元を<b>輪体（りんたい、cycle、サイクル）</b>、<InlineMath math="B_n = \mathrm{Im}\, d_{n+1}" /> の元を<b>境界（boundary）</b>といい、次を<b><InlineMath math="n" /> 次ホモロジー（homology）</b>という。</p>
                <BlockMath math="H_n(C) = Z_n / B_n" />
                <p>添字を上げる向き <InlineMath math="d^n \colon C^n \to C^{n+1}" /> の場合は<b>余鎖複体（cochain complex）</b>といい、<InlineMath math="H^n" /> を<b>コホモロジー（cohomology）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (三角形の周)">
                <p>頂点 <InlineMath math="v_0, v_1, v_2" /> と辺 <InlineMath math="e_{01}, e_{12}, e_{02}" /> からなる三角形の周を考える。<InlineMath math="C_1 \cong \mathbb{Z}^3" />、<InlineMath math="C_0 \cong \mathbb{Z}^3" /> とし、<InlineMath math="d_1 e_{ij} = v_j - v_i" /> とする。ほかの次数は <InlineMath math="0" /> である。<InlineMath math="d_1" /> の核は <InlineMath math="e_{01} + e_{12} - e_{02}" /> で生成されるので <InlineMath math="H_1 \cong \mathbb{Z}" /> である。像は成分の和が <InlineMath math="0" /> の元の全体なので <InlineMath math="H_0 \cong \mathbb{Z}" /> である。<InlineMath math="H_1" /> は1つの穴を、<InlineMath math="H_0" /> は連結成分が1つであることを表す。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>三角形の周と、輪体 <InlineMath math="e_{01}+e_{12}-e_{02}" />。</>}>
                <Fig8_4_1 />
            </Figure>
            <p className="leading-relaxed"><InlineMath math="H_n(C) = 0" /> であることは、列が <InlineMath math="C_n" /> で完全であることと同じです。ホモロジーは、完全でない度合いを測ります。鎖複体の間の射も定めます。</p>

            <ContentBox type="definition" title="Definition 8.4-2 (鎖写像)">
                <p>鎖複体の間の<b>鎖写像（chain map）</b> <InlineMath math="f \colon C \to D" /> とは、射の列 <InlineMath math="f_n \colon C_n \to D_n" /> で、次を満たすものである。</p>
                <BlockMath math="d_n^D \circ f_n = f_{n-1} \circ d_n^C" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-2 (ホモロジーの関手性)">
                <p>鎖写像は輪体を輪体に、境界を境界に送る。<InlineMath math="d x = 0" /> ならば <InlineMath math="d(f x) = f(d x) = 0" /> であり、<InlineMath math="x = d y" /> ならば <InlineMath math="f x = d(f y)" /> だからである。よって <InlineMath math="[x] \mapsto [f x]" /> により <InlineMath math="H_n(f) \colon H_n(C) \to H_n(D)" /> が定まる。鎖複体の圏を <InlineMath math="\mathrm{Ch}" /> と書くと、<InlineMath math="H_n" /> は <InlineMath math="\mathrm{Ch}" /> からの関手である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">長完全系列</h2>
            <p className="leading-relaxed">鎖複体の短完全系列 <InlineMath math="0 \to A \to B \to C \to 0" /> とは、各次数で短完全系列になる鎖写像の列のことです。ホモロジーをとると短完全性は失われますが、その代わりに次数をまたぐ長い完全系列が現れます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (ホモロジー長完全系列)">
                <p>鎖複体の短完全系列 <InlineMath math="0 \to A \xrightarrow{i} B \xrightarrow{p} C \to 0" /> に対し、連結射 <InlineMath math="\delta_n \colon H_n(C) \to H_{n-1}(A)" /> があって、次の列が完全になる。</p>
                <BlockMath math="\begin{aligned} \cdots &\to H_n(A) \to H_n(B) \to H_n(C) \\ &\xrightarrow{\delta_n} H_{n-1}(A) \to H_{n-1}(B) \to \cdots \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>複体 <InlineMath math="X" /> の境界の全体を <InlineMath math="I_n X = d(X_{n+1})" />、商を <InlineMath math="Q_n X = X_n / I_n X" /> と書く（複体 <InlineMath math="B" /> と区別するため、ここでは境界に <InlineMath math="I" /> を使う）。まず、各次数の短完全系列と縦の射 <InlineMath math="d" /> に蛇の補題（Theorem 8.3-1）を適用する。これにより、すべての <InlineMath math="n" /> で次の2つの列の完全性を得る。</p>
                <BlockMath math="0 \to Z_n A \to Z_n B \to Z_n C" />
                <BlockMath math="Q_n A \to Q_n B \to Q_n C \to 0" />
                <p>次に、<InlineMath math="d_n" /> の誘導する射 <InlineMath math="\overline{d} \colon Q_n X \to Z_{n-1} X" /> を縦の射とする図式を作る。上段は次数 <InlineMath math="n" /> の商の列、下段は次数 <InlineMath math="n - 1" /> の輪体の列である。2つの行は完全で、図式は可換である。ここで次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{Ker}\, \overline{d} &= Z_n X / I_n X = H_n(X), \\ \mathrm{Coker}\, \overline{d} &= Z_{n-1} X / I_{n-1} X \\ &= H_{n-1}(X) \end{aligned}" />
                <p>蛇の補題をもう一度適用すると、次の完全系列を得る。</p>
                <BlockMath math="\begin{aligned} &H_n A \to H_n B \to H_n C \xrightarrow{\delta_n} \\ &H_{n-1} A \to H_{n-1} B \to H_{n-1} C \end{aligned}" />
                <p>これを全次数でつなげばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">蛇の補題を2回使うだけで、長完全系列が得られました。</p>

            <ContentBox type="example" title="Example 8.4-3 (係数の短完全系列)">
                <p><InlineMath math="C" /> を各 <InlineMath math="C_n" /> が自由アーベル群の鎖複体とする。2倍写像と射影により、<InlineMath math="0 \to C \to C \to C \otimes \mathbb{Z}/2 \to 0" /> は短完全系列である。ここで <InlineMath math="C \otimes \mathbb{Z}/2" /> は各 <InlineMath math="C_n / 2 C_n" /> からなる。長完全系列の中の <InlineMath math="H_n(C) \xrightarrow{2} H_n(C)" /> を見ると、整数係数と <InlineMath math="\mathbb{Z}/2" /> 係数のホモロジーのずれが、<InlineMath math="H_{n-1}(C)" /> の位数2の元から生じることがわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鎖ホモトピー</h2>
            <p className="leading-relaxed">位相幾何学では、ホモトピックな写像は同じ不変量を与えました。代数側の対応物がこれです。</p>

            <ContentBox type="definition" title="Definition 8.4-3 (鎖ホモトピー)">
                <p>鎖写像 <InlineMath math="f, g \colon C \to D" /> の<b>鎖ホモトピー（chain homotopy）</b>とは、射の列 <InlineMath math="s_n \colon C_n \to D_{n+1}" /> で次を満たすものである。</p>
                <BlockMath math="f_n - g_n = d_{n+1}\, s_n + s_{n-1}\, d_n" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-4 (可縮な複体)">
                <p><InlineMath math="C" /> を、<InlineMath math="d_1 = \mathrm{id} \colon \mathbb{Z} \to \mathbb{Z}" /> をもち、次数 <InlineMath math="0, 1" /> 以外が零の複体とする。<InlineMath math="s_0 = \mathrm{id} \colon C_0 \to C_1" />、ほかを <InlineMath math="0" /> とすると、<InlineMath math="\mathrm{id} - 0 = d s + s d" /> が両方の次数で成り立つ。よって恒等写像は零写像と鎖ホモトピックである。</p>
            </ContentBox>
            <p className="leading-relaxed">鎖ホモトピックな写像は、ホモロジーでは区別できません。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (ホモトピー不変性)">
                <p><InlineMath math="f" /> と <InlineMath math="g" /> が鎖ホモトピックならば、すべての <InlineMath math="n" /> で次が成り立つ。</p>
                <BlockMath math="H_n(f) = H_n(g)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>輪体 <InlineMath math="x \in Z_n C" /> について <InlineMath math="d x = 0" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned} f x - g x &= d(s x) + s(d x) \\ &= d(s x) \end{aligned}" />
                <p>右辺は境界なので <InlineMath math="[f x] = [g x]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">位相幾何学のホモトピーは、特異ホモロジーの鎖複体の上に鎖ホモトピーを与えます。そのため、ホモトピー同値な空間は同型なホモロジーをもちます（代数的トポロジー）。</p>

            <ContentBox type="remark" title="圏論のその先">
                <p>ここまでの概念は、多くの分野の土台になります。位相空間のホモロジー（代数的トポロジー）、微分形式のド・ラームコホモロジー（多様体論）は、鎖複体と長完全系列を共通の言葉にしています。ホモロジー代数では、射影分解と入射分解を使って、Ext や Tor などの導来関手を体系的に作ります。そこでも、随伴と極限の保存性が、完全性を判定する基本的な道具になります。</p>
            </ContentBox>
            <p className="leading-relaxed">圏、関手、自然変換から出発し、普遍性、随伴、モナド、アーベル圏までを学びました。最後の章では、これらを統一的に見るための道具として、コンマ圏、カン拡張、モノイダル圏を扱います。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>鎖複体は <InlineMath math="d d = 0" /> を満たす列で、ホモロジーは完全性からのずれである。</li>
                    <li>ホモロジーは鎖複体の圏からの関手である。</li>
                    <li>鎖複体の短完全系列は、ホモロジーの長完全系列を与える。</li>
                    <li>鎖ホモトピックな写像は、ホモロジーに同じ写像を誘導する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
