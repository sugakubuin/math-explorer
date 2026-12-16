import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CellularAndSingularHomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、この章の中心となる定理を示します。有限 CW 複体の胞体チェイン複体のホモロジー群は、特異ホモロジー群と同型です。証明は、骨格の対の長完全系列（Lemma 5.1-1 の証明で使ったもの）を、うまく並べ替えることによります。結果として、ホモロジー群の計算は、胞体の個数と、付着次数だけに帰着されます。また、オイラー標数が、胞体分割によらない位相不変量であることも、従います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">胞体ホモロジーの同型定理</h2>

            <p className="leading-relaxed">胞体チェイン複体 <InlineMath math="(C_*^{CW}(X), d)" /> のホモロジー群を、<b>胞体ホモロジー群</b>（cellular homology group）といい、<InlineMath math="H_n^{CW}(X)" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (胞体ホモロジーと特異ホモロジーの同型)">
                <p>有限 CW 複体 <InlineMath math="X" /> について、すべての <InlineMath math="n" /> で、次の同型が成り立つ。</p>
                <BlockMath math="H_n^{CW}(X) \cong H_n(X)" />
                <p>この同型は、胞体写像 <InlineMath math="f : X \to Y" /> に関して自然である。すなわち、<InlineMath math="f_*" /> と、鎖写像 <InlineMath math="f_\#" /> が導く準同型が、対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 5.1-1 の記号を使う。<InlineMath math="j_n : H_n(X^n) \to H_n(X^n, X^{n-1})" /> と、<InlineMath math="\partial_{n+1} : H_{n+1}(X^{n+1}, X^n) \to H_n(X^n)" /> について、次の3つを確認する。</p>
                <p>(i) <InlineMath math="j_n" /> は単射である。対 <InlineMath math="(X^n, X^{n-1})" /> の長完全系列で、<InlineMath math="\ker j_n" /> は、<InlineMath math="H_n(X^{n-1})" /> の像で、Lemma 5.1-1 (2) より、<InlineMath math="H_n(X^{n-1}) = 0" /> である。</p>
                <p>(ii) <InlineMath math="\ker d_n = \ker \partial_n = \mathrm{im}\, j_n" /> である。<InlineMath math="d_n = j_{n-1} \circ \partial_n" /> で、<InlineMath math="j_{n-1}" /> が単射なので、<InlineMath math="\ker d_n = \ker \partial_n" /> で、これは、長完全系列から、<InlineMath math="\mathrm{im}\, j_n" /> である。</p>
                <p>(iii) <InlineMath math="\mathrm{im}\, d_{n+1} = j_n(\mathrm{im}\, \partial_{n+1})" /> である。<InlineMath math="d_{n+1} = j_n \circ \partial_{n+1}" /> による。</p>
                <p>(i)〜(iii) より、次の同型が成り立つ。</p>
                <BlockMath math="\begin{aligned} H_n^{CW}(X) &= \frac{\ker d_n}{\mathrm{im}\, d_{n+1}} \\ &= \frac{j_n(H_n(X^n))}{j_n(\mathrm{im}\, \partial_{n+1})} \\ &\cong \frac{H_n(X^n)}{\mathrm{im}\, \partial_{n+1}} \end{aligned}" />
                <p>一方、対 <InlineMath math="(X^{n+1}, X^n)" /> の長完全系列から、<InlineMath math="H_n(X^{n+1}) \cong H_n(X^n)/\mathrm{im}\, \partial_{n+1}" /> である。<InlineMath math="H_n(X^{n+1}) \cong H_n(X)" />（Lemma 5.1-1 (3)）より、結論を得る。自然性は、すべての写像が、対の写像に関して自然であること（Proposition 3.4-1）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、簡単な空間で確認します。</p>

            <ContentBox type="example" title="Example 5.3-1 (同型定理の確認)">
                <p>(1) 球面 <InlineMath math="S^n" /> の、胞体2個（0次元と <InlineMath math="n" /> 次元）の分割では、<InlineMath math="C_0^{CW} = C_n^{CW} = \mathbb{Z}" /> で、境界写像はすべて0（<InlineMath math="n = 1" /> のときは、Example 5.1-2 (2) より <InlineMath math="d_1 = 0" />、<InlineMath math="n \ge 2" /> のときは、隣り合う胞体がない）である。よって、<InlineMath math="H_0 = H_n = \mathbb{Z}" /> で、他は0であり、Theorem 3.5-3 と一致する。</p>
                <p>(2) 複素射影空間 <InlineMath math="\mathbb{C}P^n" /> は、奇数次の胞体がなく、<InlineMath math="d = 0" /> なので、<InlineMath math="H_{2k}(\mathbb{C}P^n) = \mathbb{Z}" />（<InlineMath math="0 \le k \le n" />）、<InlineMath math="H_{odd} = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理から、いくつかの一般的な性質が従います。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (オイラー標数の位相不変性)">
                <p>有限 CW 複体 <InlineMath math="X" /> について、胞体の個数の交代和は、ホモロジー群のベッチ数の交代和に等しい。</p>
                <BlockMath math="\chi(X) = \sum_{n} (-1)^n c_n = \sum_{n} (-1)^n b_n(X) = \chi_H(X)" />
                <p>特に、<InlineMath math="\chi(X)" /> は、胞体分割のとり方によらず、<InlineMath math="X" /> のホモトピー不変量である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_n^{CW}(X)" /> は、階数 <InlineMath math="c_n" /> の自由アーベル群で、<InlineMath math="n" /> が大きいところでは0である。Lemma 4.5-1 と Theorem 5.3-1 から、<InlineMath math="\sum (-1)^n c_n = \sum (-1)^n \mathrm{rank}\, H_n^{CW}(X) = \sum (-1)^n b_n(X)" /> である。Proposition 4.5-1 より、ホモトピー不変である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">位相不変性を使って、曲面を区別します。</p>

            <ContentBox type="example" title="Example 5.3-2 (曲面の区別)">
                <p>閉曲面 <InlineMath math="\Sigma_g" />（<InlineMath math="g \ge 0" />）と <InlineMath math="N_k" />（<InlineMath math="k \ge 1" />）のオイラー標数は、それぞれ <InlineMath math="2 - 2g" />、<InlineMath math="2 - k" />（Proposition 1.4-3）である。Corollary 5.3-1 より、これらは位相不変量なので、<InlineMath math="g \ne g'" /> ならば <InlineMath math="\Sigma_g \not\simeq \Sigma_{g'}" />、<InlineMath math="k \ne k'" /> ならば <InlineMath math="N_k \not\simeq N_{k'}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">胞体ホモロジーから従う性質</h2>

            <p className="leading-relaxed">胞体チェイン複体が、有限生成の自由アーベル群からなることから、ホモロジー群の大きさと、次数に関する制約が得られます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (胞体の個数による評価)">
                <p><InlineMath math="X" /> を、<InlineMath math="N" /> 次元の有限 CW 複体とする。次が成り立つ。</p>
                <p>(1) <InlineMath math="H_n(X)" /> は有限生成で、<InlineMath math="n > N" /> ならば <InlineMath math="H_n(X) = 0" /> である。</p>
                <p>(2) <InlineMath math="H_n(X)" /> の生成元の個数と、ベッチ数 <InlineMath math="b_n" /> は、<InlineMath math="c_n" /> 以下である。</p>
                <p>(3) <InlineMath math="H_N(X)" /> は、自由アーベル群である。</p>
                <p>(4) <InlineMath math="c_n = 0" /> となる <InlineMath math="n" /> では、<InlineMath math="H_n(X) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) <InlineMath math="H_n(X)" /> は、<InlineMath math="C_n^{CW}" /> の部分群の商群で、<InlineMath math="C_n^{CW}" /> は階数 <InlineMath math="c_n" /> の自由アーベル群である。部分群は有限生成（階数は <InlineMath math="c_n" /> 以下）で、その商群の生成元の個数も <InlineMath math="c_n" /> 以下である。(3) <InlineMath math="H_N = \ker d_N" /> は、自由アーベル群の部分群なので、自由である。(4) <InlineMath math="C_n^{CW} = 0" /> の部分商は0である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">評価を、具体例に適用します。</p>

            <ContentBox type="example" title="Example 5.3-3 (評価の応用)">
                <p>(1) <InlineMath math="n" /> 次元の有限 CW 複体では、<InlineMath math="H_n" /> は自由で、捩れをもたない。実射影平面 <InlineMath math="\mathbb{R}P^2" /> では、<InlineMath math="H_2 = 0" />、<InlineMath math="H_1 = \mathbb{Z}/2" /> で、捩れは1次に現れる。</p>
                <p>(2) 円周の楔和 <InlineMath math="\displaystyle \bigvee_m S^1" /> は、胞体が1個の頂点と <InlineMath math="m" /> 本の辺で、<InlineMath math="H_1 = \mathbb{Z}^m" /> である。<InlineMath math="H_n = 0" />（<InlineMath math="n \ge 2" />）であることが、すぐにわかる。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の仕組みと、適用範囲を整理します。</p>

            <ContentBox type="remark" title="同型定理の証明の方針">
                <p>Theorem 5.3-1 の証明の核心は、<InlineMath math="H_n(X^n)" /> が、<InlineMath math="C_n^{CW}" /> の部分群 <InlineMath math="\ker d_n" /> として実現され、<InlineMath math="H_n(X^{n+1})" /> が、その商 <InlineMath math="\ker d_n / \mathrm{im}\, d_{n+1}" /> として実現されることです。切除定理（Theorem 3.5-1）は、Lemma 5.1-1 (1) の中で、すでに使われています。無限個の胞体をもつ CW 複体では、<InlineMath math="H_n(X) \cong \varinjlim H_n(X^m)" /> の議論（コンパクト集合は有限個の胞体にしか触れないこと）が必要で、同型定理は成り立ちますが、本書では、有限 CW 複体に限ります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限 CW 複体では、胞体ホモロジー群と特異ホモロジー群が、自然に同型である（Theorem 5.3-1）。</li>
                    <li>胞体の個数の交代和は、胞体分割によらない、ホモトピー不変量である（Corollary 5.3-1）。</li>
                    <li>ホモロジー群の生成元の個数やベッチ数は、胞体の個数で押さえられ、最高次のホモロジー群は自由である（Proposition 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
