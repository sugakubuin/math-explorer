import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421u } from '../figures/Figures';

export default function ModelCompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">量化子消去まではいかなくても、重要な性質が残ることがあります。モデルの部分モデルが、いつでも初等部分構造になる、という性質です。代数閉体の拡大で方程式の解が増えても、元の体ですでに解があるかどうかは変わりません。</p>

            <p className="leading-relaxed">この性質は、ある理論を「完全に解き尽くした版」を定める考え方につながります。体に対する代数閉体、順序体に対する実閉体がその例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モデル完全性とモデル伴侶</h2>

            <p className="leading-relaxed">まず、部分モデルの性質で定義します。</p>

            <ContentBox type="definition" title="Definition 4.6-1 (モデル完全性)">
                <p>理論 <InlineMath math="T" /> のモデル <InlineMath math="\mathcal{M} \subseteq \mathcal{N}" /> について、いつでも <InlineMath math="\mathcal{M} \preceq \mathcal{N}" /> となるとき、<InlineMath math="T" /> は<b>モデル完全</b>（model complete）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (消去とモデル完全性)">
                <p>量化子消去をもつ理論では、式は量化記号のない式に直せて、量化記号のない式の真偽は部分構造で変わらないので、モデル完全である。DLO と ACF はモデル完全である。</p>
            </ContentBox>

            <p className="leading-relaxed">モデル完全な理論は、他の理論を解き尽くした版として使えます。</p>

            <ContentBox type="definition" title="Definition 4.6-2 (モデル伴侶)">
                <p>理論 <InlineMath math="T" /> に対し、モデル完全な理論 <InlineMath math="T^{\ast}" /> で、<InlineMath math="T" /> のすべてのモデルが <InlineMath math="T^{\ast}" /> のモデルに埋め込め、その逆もできるものを、<InlineMath math="T" /> の<b>モデル伴侶</b>（model companion）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-2 (体のモデル伴侶)">
                <p>ACF は体の理論のモデル伴侶である。体は代数閉包に埋め込め、代数閉体は体だからである。整域の理論のモデル伴侶でもある。</p>
            </ContentBox>

            <p className="leading-relaxed">体に対する代数閉体のような伴侶は、1つに決まるでしょうか。</p>

            <ContentBox type="proposition" title="Proposition 4.6-1 (モデル伴侶の一意性)">
                <p><InlineMath math="T" /> のモデル伴侶は、存在すれば、同じモデルをもつ理論として一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T_1, T_2" /> を伴侶とする。<InlineMath math="T_1" /> のモデル <InlineMath math="\mathcal{M}_0" /> は <InlineMath math="T" /> のモデルに埋め込め、それはさらに <InlineMath math="T_2" /> のモデル <InlineMath math="\mathcal{N}_0" /> に埋め込める。同様に <InlineMath math="\mathcal{N}_0" /> を <InlineMath math="T_1" /> のモデル <InlineMath math="\mathcal{M}_1" /> に埋め込み、繰り返す。合併 <InlineMath math="\mathcal{U}" /> は、<InlineMath math="\mathcal{M}_i" /> の鎖の合併でもあり <InlineMath math="\mathcal{N}_i" /> の鎖の合併でもある。<InlineMath math="T_1" /> はモデル完全なので <InlineMath math="\mathcal{M}_i" /> の鎖は初等鎖で、<InlineMath math="\mathcal{M}_0 \preceq \mathcal{U}" /> である。同様に <InlineMath math="\mathcal{N}_0 \preceq \mathcal{U}" /> である。よって <InlineMath math="\mathcal{M}_0 \equiv \mathcal{U} \equiv \mathcal{N}_0" /> で、<InlineMath math="\mathcal{M}_0" /> は <InlineMath math="T_2" /> の文を満たす。逆も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">順序の理論についても、伴侶がどれになるかを確かめます。</p>

            <ContentBox type="example" title="Example 4.6-3 (全順序の伴侶)">
                <p>全順序の理論のモデル伴侶は DLO である。任意の全順序は、各元の間と両端に有理数の列を差し込めば稠密で端点のない順序に埋め込める。DLO はモデル完全である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実閉体</h2>

            <p className="leading-relaxed">順序体にも、同じ役目を果たす理論があります。順序を考える体で、解けるべき方程式はすべて解ける、というものです。</p>

            <ContentBox type="definition" title="Definition 4.6-3 (実閉体)">
                <p>順序体 <InlineMath math="F" /> で、すべての正の元が平方根をもち、奇数次の多項式がすべて根をもつものを<b>実閉体</b>（real closed field）という。言語は順序環の言語 <InlineMath math="\{ 0, 1, +, -, \cdot, \leq \}" /> とし、この理論を RCF と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-4 (実閉体の例)">
                <p><InlineMath math="\mathbb{R}" /> は実閉体である。代数的な実数の全体も実閉体である。<InlineMath math="\mathbb{Q}" /> は <InlineMath math="2" /> の平方根がないので実閉体でない。</p>
            </ContentBox>

            <p className="leading-relaxed">順序体の代数の結果を1つ、道具として用意します。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 (実閉包の基本定理)">
                <p>次が成り立つ。</p>
                <p className="mt-2">(1) 順序体 <InlineMath math="K" /> は、順序を保つ代数拡大である実閉体（<b>実閉包</b>）をもち、実閉包は <InlineMath math="K" /> を固定する順序同型を除いて一意である。</p>
                <p className="mt-2">(2) 実閉体には、順序を拡張する真の代数拡大がない。</p>
                <p className="mt-2">(3) 実閉体では、多項式の中間値の定理が成り立つ。</p>
                <p className="mt-2">(4) 体の元で平方和でないものは、ある順序で負になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は、順序を拡張する代数拡大の中で極大なものをツォルンの補題でとると、実閉になることを示す。一意性は、多項式の根の個数が順序体の元の計算で決まること（シュトゥルムの定理）を使って、根の順序に従って同型を延長する。(2) は、実閉体で <InlineMath math="\sqrt{-1}" /> を添加すると代数閉体になることから従う。(3) は、(2) により既約多項式の次数が <InlineMath math="1" /> か <InlineMath math="2" /> に限られ、2次の既約因子は常に正であることによる。(4) は、平方和でない <InlineMath math="a" /> に対し、<InlineMath math="-a" /> を平方にする拡大も順序づけられる形式的実体であることを示して得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">中間値の定理の使い方を、3次式で確認します。</p>

            <ContentBox type="example" title="Example 4.6-5 (中間値の応用)">
                <p>実閉体で <InlineMath math="f(x) = x^3 - x - 1" /> は、<InlineMath math="f(1) \lt 0 \lt f(2)" /> なので <InlineMath math="1" /> と <InlineMath math="2" /> の間に根をもつ。この結論は、実数だけでなくすべての実閉体で成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">この道具により、量化子消去が示せます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-2 (実閉体の量化子消去)">
                <p>RCF は量化子消去をもつ。したがってモデル完全で、完全であり、順序体の理論のモデル伴侶である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共通の部分構造 <InlineMath math="\mathcal{A}" /> は順序整域である。<InlineMath math="A" /> の分数体の実閉包 <InlineMath math="F" /> は、(1) により <InlineMath math="\mathcal{M}, \mathcal{N}" /> の両方に順序を保って埋め込める（各モデルの中で <InlineMath math="\mathrm{Frac}(A)" /> 上代数的な元の全体が実閉包である）。<InlineMath math="b \in M" /> がみたす条件は、<InlineMath math="p_i(y) = 0" /> と <InlineMath math="q_j(y) \gt 0" /> の連言に直せる（否定と <InlineMath math="\neq" /> は、選言に分ければよい）。<InlineMath math="p_i \neq 0" /> があれば、(2) により <InlineMath math="b \in F" /> である。そうでなければ、<InlineMath math="q_j" /> の根はすべて <InlineMath math="F" /> にあるので、<InlineMath math="b" /> は根を含まない <InlineMath math="F" /> 上の区間 <InlineMath math="(c, d)" />（端は無限でもよい）にあり、(3) により <InlineMath math="q_j" /> はこの区間で符号を変えない。<InlineMath math="F" /> の中で <InlineMath math="(c, d)" /> の点 <InlineMath math="b'" /> をとれば、<InlineMath math="q_j(b') \gt 0" /> で、<InlineMath math="\mathcal{N}" /> でも同じである。判定法により消去できる。完全性は、量化記号のない文が整数の計算で決まることによる。順序体は実閉包に埋め込めるので、伴侶である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">量化子消去の力がよく分かる応用を紹介します。</p>

            <ContentBox type="example" title="Example 4.6-6 (ヒルベルトの第17問題)">
                <p>実係数の多項式 <InlineMath math="f" /> がすべての点で非負なら、有理式の平方和である。そうでないとすると、(4) により有理関数体に <InlineMath math="f \lt 0" /> となる順序がある。その実閉包 <InlineMath math="R" /> では、変数の元が <InlineMath math="f \lt 0" /> の点になる。<InlineMath math="\exists \bar{x} \, (f(\bar{x}) \lt 0)" /> はモデル完全性により <InlineMath math="\mathbb{R}" /> でも成り立ち、非負に反する。</p>
            </ContentBox>

            <Figure label="Figure 4.6-1" caption={<>量化子消去からモデル完全性、完全性、モデル伴侶が得られる関係</>}>
                <Fig421u />
            </Figure>

            <ContentBox type="remark" title="順序と定義可能性">
                <p>実閉体で定義できる1変数の集合は、量化子消去により、有限個の点と区間の和になります。この性質を<b>順序極小性</b>といい、実代数幾何や数論への応用で重要な役割を果たしています。</p>
            </ContentBox>

            <p className="leading-relaxed">代数閉体と実閉体を中心に、モデル完全性の考え方をまとめます。</p>

            <p className="leading-relaxed">モデル完全性は、解の存在が基礎の体の中で決まる、という性質の言い換えです。代数閉体では方程式、実閉体では不等式を含む条件について、これが成り立ちました。幾何の言葉では、ある点集合が空かどうかは、体を大きくしても変わらないということです。</p>

            <p className="leading-relaxed">整数の順序つきの環では、このような性質は成り立ちません。</p>

            <p className="leading-relaxed">次の章では、個々の元の型に注目して理論を調べます。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>モデル完全な理論では、部分モデルが初等部分構造になる。</li>
                    <li>モデル伴侶は存在すれば一意で、体に対する代数閉体、順序体に対する実閉体がその例である。</li>
                    <li>実閉体の量化子消去はモデル完全性と完全性を与え、ヒルベルトの第17問題の解決にも使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
