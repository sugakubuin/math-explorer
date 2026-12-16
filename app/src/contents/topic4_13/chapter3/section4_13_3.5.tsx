import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_5_1 } from '../figures/Figures';

export default function Products() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">アフィン代数的集合の直積は、座標を並べるだけで再びアフィンになりました。ところが <InlineMath math="\mathbb{P}^1 \times \mathbb{P}^1" /> は、定義のままではどの射影空間の部分集合でもありません。</p>

            <p className="leading-relaxed">また、座標が定数倍を除いてしか定まらないので、座標を単純に並べることもできません。解決策は、座標のすべての積 <InlineMath math="x_i y_j" /> を並べることです。これがセグレ埋め込みで、直積も射影多様体になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">セグレ埋め込み</h2>

            <ContentBox type="definition" title="Definition 3.5-1 (セグレ埋め込み)">
                <p>次の写像を<b>セグレ埋め込み</b>という。<InlineMath math="N = (n + 1)(m + 1) - 1" /> である。</p>
                <BlockMath math="\begin{aligned} \sigma : \mathbb{P}^n \times \mathbb{P}^m &\to \mathbb{P}^N, \\ ([x], [y]) &\mapsto [ x_i y_j ] \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (2 次曲面)">
                <p><InlineMath math="n = m = 1" /> では像は <InlineMath math="[z_{00} : z_{01} : z_{10} : z_{11}]" /> で、<InlineMath math="z_{00} z_{11} = z_{01} z_{10}" /> を満たす。<InlineMath math="\mathbb{P}^1 \times \mathbb{P}^1" /> は <InlineMath math="\mathbb{P}^3" /> の 2 次曲面である。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>曲面 <InlineMath math="z_{00} z_{11} = z_{01} z_{10}" /> は 2 組の直線で覆われる（アフィン部分 <InlineMath math="z = xy" />）。</>}>
                <Fig3_5_1 />
            </Figure>

            <p className="leading-relaxed">積を並べた行列は、階数が <InlineMath math="1" /> の行列です。階数が <InlineMath math="1" /> 以下という条件は、すべての 2 次小行列式が <InlineMath math="0" /> になることなので、像はいつも 2 次式の零点集合です。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (セグレ埋め込みの像)">
                <p><InlineMath math="\sigma" /> は単射で、像は次の射影代数的集合である。</p>
                <BlockMath math="V(z_{ij} z_{kl} - z_{il} z_{kj})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>像がこの集合に入ることは明らかである。逆にこの集合の点で <InlineMath math="z_{i_0 j_0} \neq 0" /> とする。<InlineMath math="x_i = z_{i j_0}" />、<InlineMath math="y_j = z_{i_0 j}" /> とおくと <InlineMath math="x_i y_j = z_{i j} z_{i_0 j_0}" /> なので、像に入る。逆写像がこの式で定まるので単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理で、直積に多様体の構造を入れます。<InlineMath math="\mathbb{P}^n \times \mathbb{P}^m" /> は像と同一視し、準射影多様体 <InlineMath math="X \times Y" /> はその中の部分集合とします。こうすると、射影や、射の組が、期待どおり射になります。特に対角線が閉集合になることは、位相のハウスドルフ性の代わりになる大切な性質です。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (直積の性質)">
                <p>(1) 準射影多様体 <InlineMath math="X" />、<InlineMath math="Y" /> の直積は準射影多様体で、アフィンならアフィンである。</p>
                <p className="mt-2">(2) 射影 <InlineMath math="X \times Y \to X, Y" /> は射で、射 <InlineMath math="f : Z \to X" />、<InlineMath math="g : Z \to Y" /> の組 <InlineMath math="(f, g)" /> は射である。</p>
                <p className="mt-2">(3) 対角線 <InlineMath math="\{ (x, x) \} \subset X \times X" /> は閉集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U_i \times U_j" /> の像は <InlineMath math="z_{ij} \neq 0" /> の部分で、座標 <InlineMath math="z_{kl}/z_{ij} = (x_k/x_i)(y_l/y_j)" /> により <InlineMath math="\mathbb{A}^{n + m}" /> と同型である。これから (1) と (2) が従う。(3) は、<InlineMath math="\mathbb{P}^n" /> では <InlineMath math="z_{ij} = z_{ji}" /> という方程式で定まるので閉で、<InlineMath math="X" /> はその制限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">直積の位相は、位相の直積より細かいのでした。そのため、既約な 2 つの多様体の直積が既約であることは、改めて証明する必要があります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (直積の既約性)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> が既約ならば、<InlineMath math="X \times Y" /> は既約である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \times Y = Z_1 \cup Z_2" />（閉集合）とする。<InlineMath math="\{ x \} \times Y" /> は <InlineMath math="Y" /> と同型で既約なので、<InlineMath math="Z_1" /> か <InlineMath math="Z_2" /> に含まれる。<InlineMath math="\displaystyle X_i = \{ x \mid \{x\} \times Y \subset Z_i \} = \bigcap_{y} \{ x \mid (x, y) \in Z_i \}" /> は閉集合で、<InlineMath math="X = X_1 \cup X_2" /> である。<InlineMath math="X" /> が既約なので、ある <InlineMath math="X_i = X" /> で、<InlineMath math="X \times Y = Z_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第6章の完備性の議論でも、直積は中心的な役割を果たします。具体的な計算はアフィンの場合に帰着できます。アフィンの場合、座標環は次のようになります。</p>

            <ContentBox type="example" title="Example 3.5-2 (アフィンの直積)">
                <p><InlineMath math="X \subset \mathbb{A}^n" />、<InlineMath math="Y \subset \mathbb{A}^m" /> の直積は <InlineMath math="\mathbb{A}^{n+m}" /> の閉集合で、座標環は <InlineMath math="k[X] \otimes_k k[Y]" /> の剰余環である。たとえば <InlineMath math="\mathbb{A}^1 \times \mathbb{A}^1 = \mathbb{A}^2" /> では <InlineMath math="k[x] \otimes k[y] = k[x, y]" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴェロネーゼ埋め込み</h2>

            <p className="leading-relaxed">もう 1 つの基本的な埋め込みを導入します。今度は直積ではなく、1 つの射影空間の座標から、次数 <InlineMath math="d" /> の単項式をすべて作って並べます。</p>

            <ContentBox type="definition" title="Definition 3.5-2 (ヴェロネーゼ埋め込み)">
                <p><InlineMath math="x_0, \ldots, x_n" /> の <InlineMath math="d" /> 次の単項式 <InlineMath math="x^{\alpha}" /> をすべて並べた写像 <InlineMath math="v_d : \mathbb{P}^n \to \mathbb{P}^N" />、<InlineMath math="[x] \mapsto [x^{\alpha}]" /> を<b>ヴェロネーゼ埋め込み</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (有理正規曲線とヴェロネーゼ曲面)">
                <p><InlineMath math="v_d : \mathbb{P}^1 \to \mathbb{P}^d" />、<InlineMath math="[s : t] \mapsto [s^d : s^{d-1} t : \cdots : t^d]" /> の像を<b>有理正規曲線</b>という。<InlineMath math="v_2 : \mathbb{P}^2 \to \mathbb{P}^5" /> の像を<b>ヴェロネーゼ曲面</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">単項式の比から元の座標の比が復元できるので、この写像は情報を失いません。実際、像への同型になります。射影直線の場合、像は有理正規曲線と呼ばれる基本的な曲線です。</p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (ヴェロネーゼ埋め込みは同型)">
                <p><InlineMath math="v_d" /> は、射影代数的集合 <InlineMath math="W" /> への同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W" /> を、<InlineMath math="\alpha_1 + \cdots + \alpha_r = \beta_1 + \cdots + \beta_r" /> となるすべての関係 <InlineMath math="z_{\alpha_1} \cdots z_{\alpha_r} = z_{\beta_1} \cdots z_{\beta_r}" /> で定める。像は <InlineMath math="W" /> に入る。<InlineMath math="W" /> の点では、<InlineMath math="z_{\alpha} \neq 0" /> なら <InlineMath math="\displaystyle z_{\alpha}^d = \prod_j z_{d e_j}^{\alpha_j}" /> より、ある <InlineMath math="z_{d e_i} \neq 0" /> である。そこで <InlineMath math="x_j = z_{(d-1) e_i + e_j}/z_{d e_i}" /> とおくと、関係式から <InlineMath math="z_{\alpha}/z_{d e_i} = x^{\alpha}" /> となる。これが逆の射を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この同型の利点は、次数 <InlineMath math="d" /> の方程式が、行き先の座標では 1 次式になることです。高次の超曲面の問題を、超平面の問題に置き換えられます。</p>

            <ContentBox type="corollary" title="Corollary 3.5-2 (超曲面の補集合)">
                <p>射影代数的集合 <InlineMath math="X \subset \mathbb{P}^n" /> と、次数 <InlineMath math="d > 0" /> の斉次多項式 <InlineMath math="F" /> に対して、<InlineMath math="X \setminus V(F)" /> はアフィン代数的集合に同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v_d" /> により <InlineMath math="F" /> は <InlineMath math="\mathbb{P}^N" /> の超平面 <InlineMath math="H" /> の式になり、<InlineMath math="X \setminus V(F) \cong v_d(X) \setminus H" /> である。<InlineMath math="\mathbb{P}^N \setminus H" /> は座標変換で <InlineMath math="U_0 \cong \mathbb{A}^N" /> に同型で、<InlineMath math="v_d(X) \setminus H" /> はその閉部分集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">セグレとヴェロネーゼの埋め込みは、多様体を射影空間に置く基本の方法です。同じ多様体でも、置き方はいくつもあることに触れておきます。</p>

            <ContentBox type="remark" title="埋め込みの豊富さ">
                <p>1 つの多様体は、射影空間にさまざまな仕方で埋め込めます。どの埋め込みがあるかは、多様体の上の直線束を調べる問題で、より進んだ代数幾何の主題です。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、射影空間とその中の多様体、射、直積を扱いました。次の章では視点を変え、1 つの点の近くで図形がどのような形をしているかを調べます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>セグレ埋め込みにより、射影多様体の直積は射影多様体になる。</li>
                    <li>直積の射影は射で、対角線は閉である。</li>
                    <li>ヴェロネーゼ埋め込みは同型で、超曲面の補集合はアフィンである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
