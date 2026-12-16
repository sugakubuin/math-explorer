import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MorseInequalities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ハンドル分解により、多様体のホモロジーは、指数ごとの臨界点の個数と結びつきます。本節では、臨界点の個数 <InlineMath math="c_k" /> と、ベッチ数 <InlineMath math="b_k" /> の間の不等式（モース不等式）を導きます。これは、「臨界点の個数は、位相が要求する数より少なくはなれない」ことを定量的に述べるもので、モース理論の最も基本的な応用です。係数には、体 <InlineMath math="F" /> を固定します（<InlineMath math="F = \mathbb{Q}" /> や <InlineMath math="\mathbb{Z}/2" /> など）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界点と相対ホモロジー</h2>

            <p className="leading-relaxed">以下、<InlineMath math="M" /> は境界のないコンパクトな <InlineMath math="n" /> 次元多様体、<InlineMath math="f" /> は、臨界値が相異なるモース関数とします（Proposition 3.3-1）。体 <InlineMath math="F" /> を係数とするホモロジー群（代数的トポロジーで、ユニバーサル係数定理とともに扱うもの。4-9 代数的トポロジー の Theorem 7.3-2 を参照）を <InlineMath math="H_k(\,\cdot\,)" /> と書きます。まず、臨界点を1つ通過する前後の相対ホモロジーを求めます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (1つの臨界点を通過するときの相対ホモロジー)">
                <p><InlineMath math="f" /> の臨界点 <InlineMath math="p" /> の指数を <InlineMath math="\lambda" />、<InlineMath math="f(p) = c" /> とし、<InlineMath math="\varepsilon > 0" /> を Theorem 3.3-2 のようにとる。このとき、次が成り立つ。</p>
                <BlockMath math="H_k\bigl(M^{c+\varepsilon}, M^{c-\varepsilon}\bigr) \cong \begin{cases} F & (k = \lambda) \\ 0 & (k \ne \lambda) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-2 (2) により、<InlineMath math="M^{c-\varepsilon} \cup e^\lambda" /> は <InlineMath math="M^{c+\varepsilon}" /> の変形レトラクトである。包含写像は、ホモロジーの同型を導き（4-9 代数的トポロジー の Theorem 3.2-2）、対 <InlineMath math="(M^{c-\varepsilon} \cup e^\lambda, M^{c-\varepsilon})" /> から <InlineMath math="(M^{c+\varepsilon}, M^{c-\varepsilon})" /> への写像による、長完全系列の間の五項補題（4-9 代数的トポロジー の Proposition 3.4-1）から、<InlineMath math="H_k(M^{c+\varepsilon}, M^{c-\varepsilon}) \cong H_k(M^{c-\varepsilon} \cup e^\lambda, M^{c-\varepsilon})" /> となる。右辺の対は、良い対で、商空間は球面 <InlineMath math="S^\lambda" /> である。したがって、4-9 代数的トポロジー の Theorem 3.5-2 により、右辺は <InlineMath math="\tilde{H}_k(S^\lambda)" /> に同型で、これは <InlineMath math="k = \lambda" /> のとき <InlineMath math="F" />、それ以外は <InlineMath math="0" /> である（4-9 代数的トポロジー の Theorem 3.5-3）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスで、この補題を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-1 (トーラスの下位集合)">
                <p>Example 3.3-1 のトーラスで、<InlineMath math="c_1" />（指数 <InlineMath math="1" />）を通過する前後は、円板 <InlineMath math="M^a" /> から円筒 <InlineMath math="M^b" /> への変化で、<InlineMath math="H_1(M^b, M^a) \cong H_1(\text{円筒}, \text{円板}) \cong F" /> である。実際、円筒は円周にホモトピー同値で <InlineMath math="H_1 = F" />、円板は可縮なので、長完全系列から <InlineMath math="H_1(M^b, M^a) \cong F" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">臨界点の個数と、ベッチ数を、次のように定義します。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (モース数とモース多項式)">
                <p>モース関数 <InlineMath math="f" /> の指数 <InlineMath math="k" /> の臨界点の個数を <InlineMath math="c_k" />（<b>モース数</b>）、<InlineMath math="k" /> 次ベッチ数を <InlineMath math="b_k = \dim_F H_k(M)" /> とする。次の多項式を、それぞれ <InlineMath math="f" /> の<b>モース多項式</b>、<InlineMath math="M" /> の<b>ポアンカレ多項式</b>という。</p>
                <BlockMath math="\mathcal{M}_f(t) = \sum_{k=0}^n c_k t^k, \qquad \mathcal{P}_M(t) = \sum_{k=0}^n b_k t^k" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (球面のモース多項式)">
                <p><InlineMath math="S^n" /> の高さ関数について、<InlineMath math="c_0 = c_n = 1" /> で、他は <InlineMath math="0" /> なので、<InlineMath math="\mathcal{M}_f(t) = 1 + t^n" /> である。一方、<InlineMath math="S^n" /> のベッチ数は <InlineMath math="b_0 = b_n = 1" /> で、<InlineMath math="\mathcal{P}_{S^n}(t) = 1 + t^n" /> となり、両者は一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モース不等式</h2>

            <p className="leading-relaxed">臨界値を、1つずつ通過するごとに、ポアンカレ多項式が、どう変わるかを調べます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-2 (1ステップの変化)">
                <p>Lemma 3.4-1 の状況で、<InlineMath math="X = M^{c-\varepsilon}" />、<InlineMath math="X' = M^{c+\varepsilon}" /> とし、<InlineMath math="\mathcal{P}_X(t)" />、<InlineMath math="\mathcal{P}_{X'}(t)" /> を、それぞれのポアンカレ多項式とする。このとき、次のいずれかが成り立つ。</p>
                <p>(1) <InlineMath math="\mathcal{P}_{X'}(t) = \mathcal{P}_X(t) + t^\lambda" /></p>
                <p>(2) <InlineMath math="\mathcal{P}_{X'}(t) = \mathcal{P}_X(t) - t^{\lambda - 1}" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対 <InlineMath math="(X', X)" /> の長完全系列（4-9 代数的トポロジー の Theorem 3.4-1）を考える。Lemma 3.4-1 により、<InlineMath math="H_k(X', X)" /> は、<InlineMath math="k = \lambda" /> のときだけ <InlineMath math="F" />、それ以外は <InlineMath math="0" /> である。したがって、<InlineMath math="k \ne \lambda, \lambda - 1" /> では、<InlineMath math="H_k(X) \to H_k(X')" /> は同型である。<InlineMath math="k = \lambda" /> の近くでは、次の完全系列が残る。</p>
                <BlockMath math="0 \to H_\lambda(X) \to H_\lambda(X') \to F \xrightarrow{\ \partial\ } H_{\lambda-1}(X) \to H_{\lambda-1}(X') \to 0" />
                <p>最初の <InlineMath math="0" /> は、<InlineMath math="H_{\lambda+1}(X', X) = 0" /> による。最後の <InlineMath math="0" /> は、<InlineMath math="H_{\lambda-1}(X', X) = 0" /> による。<InlineMath math="\partial : F \to H_{\lambda-1}(X)" /> は、1次元のベクトル空間からの線形写像なので、零写像であるか、単射である。</p>
                <p><InlineMath math="\partial = 0" /> のとき、<InlineMath math="H_\lambda(X') \to F" /> は全射で、<InlineMath math="\dim H_\lambda(X') = \dim H_\lambda(X) + 1" />、<InlineMath math="H_{\lambda-1}(X) \cong H_{\lambda-1}(X')" /> となり、(1) が成り立つ。<InlineMath math="\partial" /> が単射のとき、<InlineMath math="H_\lambda(X) \cong H_\lambda(X')" /> で、<InlineMath math="\dim H_{\lambda-1}(X') = \dim H_{\lambda-1}(X) - 1" /> となり、(2) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を、すべての臨界値について足し合わせると、モース不等式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (モース不等式)">
                <p>コンパクトな多様体 <InlineMath math="M" /> 上のモース関数 <InlineMath math="f" /> について、非負整数を係数とする多項式 <InlineMath math="R(t)" /> が存在して、次が成り立つ。</p>
                <BlockMath math="\mathcal{M}_f(t) - \mathcal{P}_M(t) = (1 + t)\, R(t)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.3-1 により、臨界値が相異なるとしてよい。臨界値を小さい順に並べ、各臨界値を通過するステップごとに、Lemma 3.4-2 を適用する。<InlineMath math="M^{a_0} = \emptyset" /> のポアンカレ多項式は <InlineMath math="0" /> で、<InlineMath math="M^{a_m} = M" /> のそれは <InlineMath math="\mathcal{P}_M" /> である。指数 <InlineMath math="\lambda_i" /> の <InlineMath math="i" /> 番目のステップでは、(1) の場合、多項式の増分は <InlineMath math="t^{\lambda_i}" /> で、(2) の場合、増分は <InlineMath math="-t^{\lambda_i - 1} = t^{\lambda_i} - (1 + t) t^{\lambda_i - 1}" /> である。したがって、いずれの場合も、増分は <InlineMath math="t^{\lambda_i} - (1 + t) R_i(t)" /> と書ける。ここで、<InlineMath math="R_i = 0" />（(1) の場合）または <InlineMath math="R_i = t^{\lambda_i - 1}" />（(2) の場合）で、非負整数係数である。すべてのステップを足すと、次を得る。</p>
                <BlockMath math="\mathcal{P}_M(t) = \sum_i t^{\lambda_i} - (1 + t) \sum_i R_i(t) = \mathcal{M}_f(t) - (1 + t) R(t)" />
                <p>ここで、<InlineMath math="\displaystyle R = \sum_i R_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">射影平面で、この不等式を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-3 (射影平面のモース不等式)">
                <p>Example 3.1-3 の <InlineMath math="\mathbb{R}P^2" /> 上のモース関数は、<InlineMath math="c_0 = c_1 = c_2 = 1" /> で、<InlineMath math="\mathcal{M}_f(t) = 1 + t + t^2" /> である。<InlineMath math="F = \mathbb{Z}/2" /> のとき、<InlineMath math="b_0 = b_1 = b_2 = 1" /> で、<InlineMath math="\mathcal{P} = \mathcal{M}_f" />、<InlineMath math="R = 0" /> である。<InlineMath math="F = \mathbb{Q}" /> のとき、<InlineMath math="b_0 = 1" />、<InlineMath math="b_1 = b_2 = 0" /> で、<InlineMath math="\mathcal{M}_f - \mathcal{P} = t + t^2 = (1 + t)\, t" /> となり、<InlineMath math="R(t) = t" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.4-1 の係数を比較すると、通常の不等式の形が得られます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (弱モース不等式・強モース不等式とオイラー標数)">
                <p>Theorem 3.4-1 の状況で、次が成り立つ。</p>
                <p>(1) すべての <InlineMath math="k" /> について、<InlineMath math="c_k \ge b_k" /> である。</p>
                <p>(2) すべての <InlineMath math="k" /> について、次が成り立つ。</p>
                <BlockMath math="\sum_{j=0}^k (-1)^{k-j} c_j \ \ge\ \sum_{j=0}^k (-1)^{k-j} b_j" />
                <p>(3) 次が成り立つ。</p>
                <BlockMath math="\sum_{k=0}^n (-1)^k c_k = \sum_{k=0}^n (-1)^k b_k = \chi(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R(t) = \sum r_k t^k" /> とおく（<InlineMath math="r_k \ge 0" />、<InlineMath math="r_{-1} = 0" />）。Theorem 3.4-1 の <InlineMath math="t^k" /> の係数を比べると、<InlineMath math="c_k - b_k = r_k + r_{k-1}" /> である。(1) は、<InlineMath math="r_k, r_{k-1} \ge 0" /> から従う。(2) は、この式に <InlineMath math="(-1)^{k-j}" /> を掛けて <InlineMath math="j = 0, \dots, k" /> で足すと、右辺が <InlineMath math="r_k" /> に打ち消し合う（<InlineMath math="r_{-1} = 0" />）ので、<InlineMath math="\displaystyle \sum_{j \le k} (-1)^{k-j}(c_j - b_j) = r_k \ge 0" /> となる。(3) は、<InlineMath math="t = -1" /> を代入すると、<InlineMath math="(1 + t) R(t)" /> が消えて、<InlineMath math="\mathcal{M}_f(-1) = \mathcal{P}_M(-1)" /> を得る。右辺は、4-9 代数的トポロジー の Corollary 5.3-1 により、オイラー標数 <InlineMath math="\chi(M)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスの場合に、系の不等式を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-4 (トーラスとオイラー標数)">
                <p>Example 3.3-4 のトーラスでは、<InlineMath math="c = (1, 2, 1)" /> で、<InlineMath math="\chi(T^2) = 1 - 2 + 1 = 0" /> となる。ベッチ数は、<InlineMath math="b = (1, 2, 1)" /> で、すべての不等式が等号になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全なモース関数</h2>

            <p className="leading-relaxed">すべての <InlineMath math="k" /> で <InlineMath math="c_k = b_k" /> となるモース関数を、完全なモース関数といいます。次の判定法は、指数の偶奇だけで、完全性を判定できる場合を与えます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-2 (完全性の判定)">
                <p>モース関数 <InlineMath math="f" /> の臨界点の指数に、差がちょうど <InlineMath math="1" /> となる組がない（<InlineMath math="c_k \ne 0" /> ならば、<InlineMath math="c_{k-1} = c_{k+1} = 0" />）とする。このとき、すべての <InlineMath math="k" /> について、<InlineMath math="c_k = b_k" /> である。特に、すべての指数が偶数ならば、<InlineMath math="f" /> は完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 3.4-1 の証明の記号で、<InlineMath math="c_k - b_k = r_k + r_{k-1}" /> である。<InlineMath math="c_k \ne 0" /> とすると、<InlineMath math="c_{k+1} = 0" /> で、<InlineMath math="b_{k+1} \le c_{k+1} = 0" /> なので、<InlineMath math="0 = c_{k+1} - b_{k+1} = r_{k+1} + r_k" /> となり、<InlineMath math="r_k = 0" /> を得る。同様に、<InlineMath math="c_{k-1} = 0" /> から <InlineMath math="r_{k-1} = 0" /> を得る。<InlineMath math="c_k = 0" /> の場合は、<InlineMath math="b_k \le c_k" /> から <InlineMath math="b_k = 0 = c_k" /> である。<InlineMath math="c_k \ne 0" /> の場合は、<InlineMath math="r_k = r_{k-1} = 0" /> より、<InlineMath math="c_k = b_k" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">複素射影空間の場合に、この判定法を使います。</p>

            <ContentBox type="example" title="Example 3.4-5 (指数が偶数の例)">
                <p>複素射影空間 <InlineMath math="\mathbb{C}P^n" /> 上で、関数 <InlineMath math="\displaystyle f([z_0 : \cdots : z_n]) = \dfrac{\sum_j j\, |z_j|^2}{\sum_j |z_j|^2}" /> を考える。臨界点は <InlineMath math="[0 : \cdots : 1 : \cdots : 0]" />（<InlineMath math="n + 1" /> 個）で、指数は <InlineMath math="0, 2, 4, \dots, 2n" /> である（§3.5 で確かめる）。すべて偶数なので、Corollary 3.4-2 により <InlineMath math="b_{2j} = 1" />、<InlineMath math="b_{2j+1} = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、モース不等式の意味を確認します。</p>

            <ContentBox type="remark" title="モース不等式の意味と応用">
                <p>モース不等式は、位相不変量であるベッチ数が、関数の臨界点の個数の下限を与える、という形で使われます。たとえば、トーラス上の任意のモース関数は、少なくとも4つの臨界点をもち、一般に、閉曲面上の関数の臨界点の個数は、<InlineMath math="\displaystyle \sum_k b_k" /> 以上です。逆に、ある多様体上に、<InlineMath math="c_k = b_k" /> となる完全なモース関数が存在すれば、その多様体のホモロジーが、臨界点の個数から直接わかります。ただし、完全なモース関数が存在しない多様体も多く、そのような場合には、Theorem 3.4-1 の余り多項式 <InlineMath math="R(t)" /> が、臨界点の間の、境界写像による打ち消しの情報（モース＝スメール複体）を担っています。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数 <InlineMath math="\lambda" /> の臨界点の通過は、相対ホモロジーを、次数 <InlineMath math="\lambda" /> に1次元だけ加える。ポアンカレ多項式は、<InlineMath math="+ t^\lambda" /> か <InlineMath math="- t^{\lambda-1}" /> だけ変化する。</li>
                    <li>モース不等式：<InlineMath math="\mathcal{M}_f(t) - \mathcal{P}_M(t) = (1 + t) R(t)" />（<InlineMath math="R" /> は非負整数係数）。特に、<InlineMath math="c_k \ge b_k" /> で、<InlineMath math="\sum (-1)^k c_k = \chi(M)" /> である。</li>
                    <li>指数が隣り合わなければ、モース関数は完全（<InlineMath math="c_k = b_k" />）である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
