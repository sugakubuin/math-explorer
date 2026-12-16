import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DefinitionOfHomologyGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">円周の中には、境界をもたない閉じた道があって、それが何かの境界にはなっていません。これが、円周の「穴」です。この観察を代数的に表したのが、ホモロジー群です。境界のないチェイン（サイクル）のうち、あるチェインの境界になっているもの（バウンダリー）を無視して、残りの違いを数えます。本節では、ホモロジー群を定義し、基本的な性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">サイクルとバウンダリー</h2>

            <p className="leading-relaxed">以下、チェイン複体 <InlineMath math="(C_*, \partial)" /> について定義します。単体チェイン複体 <InlineMath math="C_*(K)" /> は、その例です。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (サイクル・バウンダリー)">
                <p>チェイン複体 <InlineMath math="(C_*, \partial)" /> に対し、次の部分群を定める。</p>
                <BlockMath math="Z_n = \ker \partial_n, \qquad B_n = \mathrm{im}\, \partial_{n+1}" />
                <p><InlineMath math="Z_n" /> の元を <b><InlineMath math="n" /> サイクル（<InlineMath math="n" />-cycle）</b>、<InlineMath math="B_n" /> の元を <b><InlineMath math="n" /> バウンダリー（<InlineMath math="n" />-boundary）</b>という。<InlineMath math="\partial_n \partial_{n+1} = 0" /> より、<InlineMath math="B_n \subset Z_n" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (三角形の周のサイクル)">
                <p>三角形の周 <InlineMath math="K" />（頂点 <InlineMath math="v_0, v_1, v_2" />）では、<InlineMath math="C_1 = \mathbb{Z}^3" />、<InlineMath math="C_0 = \mathbb{Z}^3" />、<InlineMath math="C_2 = 0" /> である。<InlineMath math="Z_1 = \ker \partial_1" /> は、Example 2.2-3 の <InlineMath math="z = [v_0, v_1] + [v_1, v_2] - [v_0, v_2]" /> で生成される <InlineMath math="\mathbb{Z}" /> で、<InlineMath math="B_1 = 0" /> である。<InlineMath math="Z_0 = C_0" /> で、<InlineMath math="B_0 = \mathrm{im}\, \partial_1" /> は、<InlineMath math="v_1 - v_0,\ v_2 - v_1" /> で生成される階数2の部分群である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモロジー群</h2>

            <p className="leading-relaxed">バウンダリーであるサイクルは、「穴を囲んでいない」サイクルです。これらを0とみなして、商群をとります。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (ホモロジー群)">
                <p>チェイン複体 <InlineMath math="(C_*, \partial)" /> の商群を、<b><InlineMath math="n" /> 次ホモロジー群（<InlineMath math="n" />-th homology group）</b>といい、<InlineMath math="H_n(C_*)" /> と書く。</p>
                <BlockMath math="H_n(C_*) = Z_n / B_n = \ker \partial_n / \mathrm{im}\, \partial_{n+1}" />
                <p>サイクル <InlineMath math="z" /> の類を、<b>ホモロジー類</b>といい、<InlineMath math="[z]" /> と書く。2つのサイクル <InlineMath math="z, z'" /> が、<InlineMath math="z - z' \in B_n" /> を満たすとき、<b>ホモローグ（homologous）</b>という。単体的複体 <InlineMath math="K" /> について、<InlineMath math="H_n(K) = H_n(C_*(K))" /> と書き、<b>単体ホモロジー群</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (ホモロジー群の例)">
                <p>(1) 1点 <InlineMath math="K = \{v\}" /> では、<InlineMath math="C_0 = \mathbb{Z}" />、他は0で、<InlineMath math="H_0 = \mathbb{Z}" /> である。</p>
                <p>(2) 線分 <InlineMath math="K = \{[v_0, v_1], v_0, v_1\}" /> では、<InlineMath math="\partial_1[v_0, v_1] = v_1 - v_0" /> は単射なので、<InlineMath math="Z_1 = 0" /> で、<InlineMath math="H_1 = 0" /> である。<InlineMath math="Z_0 = \mathbb{Z}^2" />、<InlineMath math="B_0 = \mathbb{Z}(v_1 - v_0)" /> なので、<InlineMath math="H_0 = \mathbb{Z}^2 / \mathbb{Z}(v_1 - v_0) \cong \mathbb{Z}" /> である。</p>
                <p>(3) 三角形の周では、Example 2.3-1 より、<InlineMath math="H_1 = Z_1 / 0 \cong \mathbb{Z}" /> で、サイクル <InlineMath math="z" /> が生成元である。<InlineMath math="H_0 = \mathbb{Z}^3 / B_0 \cong \mathbb{Z}" /> である（Proposition 2.3-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">鎖写像は、サイクルをサイクルに、バウンダリーをバウンダリーに写すので、ホモロジー群の間の準同型を導きます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (鎖写像が導く準同型)">
                <p>鎖写像 <InlineMath math="\varphi : C_* \to D_*" /> は、準同型 <InlineMath math="\varphi_* : H_n(C_*) \to H_n(D_*)" /> を、<InlineMath math="\varphi_*[z] = [\varphi(z)]" /> で定める。また、<InlineMath math="(\psi \circ \varphi)_* = \psi_* \circ \varphi_*" />、<InlineMath math="(\mathrm{id})_* = \mathrm{id}" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z \in Z_n(C)" /> ならば、<InlineMath math="\partial \varphi(z) = \varphi(\partial z) = 0" /> なので、<InlineMath math="\varphi(z) \in Z_n(D)" /> である。<InlineMath math="z = \partial c" /> ならば、<InlineMath math="\varphi(z) = \partial \varphi(c) \in B_n(D)" /> である。よって <InlineMath math="\varphi_*" /> は well-defined な準同型である。関手性は、定義から明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に、単体写像 <InlineMath math="f : K \to L" /> は、Proposition 2.2-3 により、ホモロジー群の準同型 <InlineMath math="f_* : H_n(K) \to H_n(L)" /> を定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">0次ホモロジーと被約ホモロジー</h2>

            <p className="leading-relaxed">0次ホモロジー群は、空間の連結成分の個数を数えます。単体的複体 <InlineMath math="K" /> の頂点どうしが、辺をたどって結べるとき、同じ連結成分に属するとします。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (0次ホモロジー群)">
                <p>単体的複体 <InlineMath math="K" /> が、<InlineMath math="c" /> 個の連結成分をもつとき、<InlineMath math="H_0(K) \cong \mathbb{Z}^c" /> である。特に、連結ならば <InlineMath math="H_0(K) \cong \mathbb{Z}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点集合を、連結成分 <InlineMath math="V_1, \ldots, V_c" /> に分ける。<InlineMath math="\varepsilon_i : C_0(K) \to \mathbb{Z}" /> を、<InlineMath math="V_i" /> の頂点の係数の和とし、<InlineMath math="\varepsilon = (\varepsilon_1, \ldots, \varepsilon_c) : C_0 \to \mathbb{Z}^c" /> とおく。辺 <InlineMath math="[u, w]" /> の両端は同じ成分に属するので、<InlineMath math="\varepsilon(\partial [u, w]) = \varepsilon(w - u) = 0" /> で、<InlineMath math="\varepsilon" /> は <InlineMath math="H_0 = C_0 / B_0 \to \mathbb{Z}^c" /> を導く。これは、全射である。</p>
                <p>単射であることを示す。<InlineMath math="\varepsilon(x) = 0" /> とし、各成分 <InlineMath math="V_i" /> に基点 <InlineMath math="w_i" /> を固定する。<InlineMath math="x = \sum n_v v" /> について、各成分で <InlineMath math="\displaystyle \sum_{v \in V_i} n_v = 0" /> なので、<InlineMath math="x = \sum n_v (v - w_{i(v)})" /> である。頂点 <InlineMath math="v" /> から <InlineMath math="w_i" /> まで、辺の列 <InlineMath math="v = u_0, u_1, \ldots, u_r = w_i" /> でたどると、<InlineMath math="\displaystyle v - w_i = \sum_k (u_k - u_{k+1}) = -\partial \sum_k [u_k, u_{k+1}]" /> となり、<InlineMath math="v - w_i \in B_0" /> である。したがって <InlineMath math="x \in B_0" /> で、<InlineMath math="H_0 \to \mathbb{Z}^c" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1点のホモロジー群は <InlineMath math="H_0 = \mathbb{Z}" /> だけが0でなく、これが連結空間に共通の、自明な部分です。この自明な部分を除いて、「本質的な」ホモロジー群を取り出すのが、被約ホモロジーです。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (被約ホモロジー群)">
                <p>空でない単体的複体 <InlineMath math="K" /> に対し、<InlineMath math="\varepsilon : C_0(K) \to \mathbb{Z}" /> を、各頂点を <InlineMath math="1" /> に写す準同型（<b>係数和</b>、augmentation）とする。<InlineMath math="\varepsilon \partial_1 = 0" /> なので、<InlineMath math="\tilde{C}_{-1} = \mathbb{Z}" />、<InlineMath math="\partial_0 = \varepsilon" /> として、チェイン複体</p>
                <BlockMath math="\cdots \to C_1(K) \xrightarrow{\partial_1} C_0(K) \xrightarrow{\ \varepsilon\ } \mathbb{Z} \to 0" />
                <p>が得られる。この複体のホモロジー群を、<b>被約ホモロジー群（reduced homology group）</b>といい、<InlineMath math="\tilde{H}_n(K)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (被約ホモロジー群の例)">
                <p><InlineMath math="n \ge 1" /> では <InlineMath math="\tilde{H}_n(K) = H_n(K)" /> である。<InlineMath math="\tilde{H}_0(K) = \ker \varepsilon / B_0" /> は、<InlineMath math="\varepsilon" /> が <InlineMath math="H_0(K) \to \mathbb{Z}" /> を導くので、<InlineMath math="H_0(K) \cong \tilde{H}_0(K) \oplus \mathbb{Z}" /> で、<InlineMath math="K" /> が <InlineMath math="c" /> 個の連結成分をもつとき、<InlineMath math="\tilde{H}_0(K) \cong \mathbb{Z}^{c-1}" /> である（Proposition 2.3-2）。特に、連結なら <InlineMath math="\tilde{H}_0(K) = 0" /> で、1点では、<InlineMath math="\tilde{H}_n = 0" />（すべての <InlineMath math="n" />）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベッチ数と捩れ</h2>

            <p className="leading-relaxed">単体的複体のチェイン群は、有限生成自由アーベル群なので、そのサイクルやバウンダリーも、有限生成自由アーベル群です（自由アーベル群の部分群は、自由アーベル群です。3-9 環論 の Theorem 11.3-1 の系として得られます）。したがって、ホモロジー群 <InlineMath math="H_n(K) = Z_n / B_n" /> は、有限生成アーベル群で、有限生成アーベル群の基本定理（3-9 環論 の Theorem 11.4-1）により、自由部分と有限部分に分解されます。</p>

            <ContentBox type="definition" title="Definition 2.3-4 (ベッチ数と捩れ部分群)">
                <p>有限生成アーベル群 <InlineMath math="H_n(K)" /> を、次のように分解する。</p>
                <BlockMath math="H_n(K) \cong \mathbb{Z}^{b_n} \oplus T_n" />
                <p>ここで、<InlineMath math="T_n" /> は有限アーベル群（<b>捩れ（ねじれ）部分群</b>、torsion subgroup）である。自由部分の階数 <InlineMath math="b_n = \mathrm{rank}\, H_n(K)" /> を、<b><InlineMath math="n" /> 次ベッチ数（Betti number）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (ベッチ数の例)">
                <p>三角形の周（円周）では、<InlineMath math="b_0 = 1" />、<InlineMath math="b_1 = 1" />、<InlineMath math="T_n = 0" /> である。ベッチ数 <InlineMath math="b_0" /> は連結成分の個数を、<InlineMath math="b_1" /> は独立な1次元の穴の個数を表す。実射影平面では、<InlineMath math="H_1 \cong \mathbb{Z}/2" /> となり、<InlineMath math="b_1 = 0" />、<InlineMath math="T_1 = \mathbb{Z}/2" /> である（§2.4）。</p>
            </ContentBox>

            <p className="leading-relaxed">ベッチ数は、チェイン群の階数と、境界作用素の階数から、計算できます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (ベッチ数の計算公式)">
                <p>チェイン群が有限生成自由アーベル群のとき、境界作用素 <InlineMath math="\partial_n" /> の像の階数を <InlineMath math="r_n = \mathrm{rank}\, B_{n-1}" /> と書くと、次が成り立つ。</p>
                <BlockMath math="b_n = \mathrm{rank}\, C_n - r_n - r_{n+1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>アーベル群の完全系列 <InlineMath math="0 \to Z_n \to C_n \to B_{n-1} \to 0" /> に、階数の加法性（<InlineMath math="\otimes \mathbb{Q}" /> をとって次元を数える）を使うと、<InlineMath math="\mathrm{rank}\, Z_n = \mathrm{rank}\, C_n - r_n" /> を得る。また、<InlineMath math="0 \to B_n \to Z_n \to H_n \to 0" /> より、<InlineMath math="b_n = \mathrm{rank}\, H_n = \mathrm{rank}\, Z_n - r_{n+1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式では、整数係数の細かい情報（捩れ）は捉えられませんが、階数だけなら、行列の階数の計算に帰着します。捩れ部分は、境界行列のスミス標準形（3-9 環論 の Theorem 11.2-1）から読み取れます。</p>

            <ContentBox type="remark" title="ホモロジーの直観：穴を数える">
                <p><InlineMath math="H_1" /> は「1次元の穴」、<InlineMath math="H_2" /> は「2次元の穴（空洞）」を数える、と直観的に理解できます。円周では、周を一周するサイクルが、どの2次元の面の境界にもならないので、穴が1つあります。球面では、閉じた曲面が、内部に空洞を囲んでいるので、<InlineMath math="H_2 = \mathbb{Z}" /> です。トーラスは、1次元の穴が2つ（経線方向と緯線方向）と、空洞が1つあり、<InlineMath math="b_1 = 2" />、<InlineMath math="b_2 = 1" /> です。実射影平面で現れる捩れ部分 <InlineMath math="\mathbb{Z}/2" /> は、「2回まわると境界になるサイクル」に対応し、係数が整数の場合に特有の現象です。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>サイクル <InlineMath math="Z_n = \ker \partial_n" /> を、バウンダリー <InlineMath math="B_n = \mathrm{im}\, \partial_{n+1}" /> で割った商が、ホモロジー群 <InlineMath math="H_n" /> である（Definition 2.3-2）。</li>
                    <li>鎖写像はホモロジー群の準同型を導き、関手性をもつ（Proposition 2.3-1）。</li>
                    <li><InlineMath math="H_0(K) \cong \mathbb{Z}^c" />（<InlineMath math="c" /> は連結成分の個数）である（Proposition 2.3-2）。</li>
                    <li>被約ホモロジーは、<InlineMath math="H_0" /> の自明な部分 <InlineMath math="\mathbb{Z}" /> を除いたものである（Definition 2.3-3）。</li>
                    <li>ホモロジー群は <InlineMath math="\mathbb{Z}^{b_n} \oplus T_n" /> と分解し、<InlineMath math="b_n = \mathrm{rank}\, C_n - r_n - r_{n+1}" /> である（Proposition 2.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
