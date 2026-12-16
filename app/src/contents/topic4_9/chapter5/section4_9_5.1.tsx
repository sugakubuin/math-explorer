import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CellularChainComplex() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">単体ホモロジーは、有限生成のチェイン群から計算できますが、三角形分割に必要な単体の個数は、多くなりがちです。例えば、トーラスの三角形分割には、少なくとも7個の頂点が必要で、前の章の計算でも、9頂点、27辺、18個の三角形を扱いました。一方、CW 複体としてのトーラスは、胞体が4個（0次元1個、1次元2個、2次元1個）で済みます。本章では、CW 複体の胞体を基底とするチェイン複体を作り、そのホモロジー群が、特異ホモロジー群と一致することを示します。本節では、その胞体チェイン複体を定義します。以下、CW 複体は、有限 CW 複体（Definition 1.1-3）とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">骨格のホモロジー</h2>

            <p className="leading-relaxed">胞体チェイン群は、骨格の対の相対ホモロジー群として定めます。そのために、骨格のホモロジー群についての、次の事実を使います。以下では、<InlineMath math="X^{-1} = \emptyset" /> とし、<InlineMath math="c_n" /> を、<InlineMath math="X" /> の <InlineMath math="n" /> 次元胞体の個数とします。</p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (骨格のホモロジー群)">
                <p><InlineMath math="X" /> を有限 CW 複体とする。次が成り立つ。</p>
                <p>(1) <InlineMath math="H_k(X^n, X^{n-1}) \cong \mathbb{Z}^{c_n}" />（<InlineMath math="k = n" />）、<InlineMath math="H_k(X^n, X^{n-1}) = 0" />（<InlineMath math="k \ne n" />）</p>
                <p>(2) <InlineMath math="k > n" /> ならば、<InlineMath math="H_k(X^n) = 0" /></p>
                <p>(3) <InlineMath math="n > k" /> ならば、包含写像が導く準同型 <InlineMath math="H_k(X^n) \to H_k(X)" /> は同型</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n = 0" /> のとき、<InlineMath math="X^0" /> は <InlineMath math="c_0" /> 個の点からなる離散空間で、Proposition 3.1-3 から明らか。<InlineMath math="n \ge 1" /> のとき、特性写像 <InlineMath math="\Phi_\alpha : D^n \to X^n" /> は、連続な全単射 <InlineMath math="\displaystyle \bigvee_\alpha (D^n_\alpha / S^{n-1}) \to X^n / X^{n-1}" /> を導く。コンパクトからハウスドルフへの連続な全単射なので、同相写像で、<InlineMath math="X^n / X^{n-1}" /> は <InlineMath math="c_n" /> 個の <InlineMath math="n" /> 次元球面の楔和である。有限 CW 対は良い対なので（Example 3.5-3 (2)）、Theorem 3.5-2、Proposition 4.1-3、Theorem 3.5-3 から、<InlineMath math="H_k(X^n, X^{n-1}) \cong \tilde{H}_k(\bigvee S^n)" /> は、主張どおりの群である。</p>
                <p>(2) 長完全系列 <InlineMath math="H_{k+1}(X^n, X^{n-1}) \to H_k(X^{n-1}) \to H_k(X^n) \to H_k(X^n, X^{n-1})" /> で、<InlineMath math="k > n" /> ならば、両端が (1) より0なので、<InlineMath math="H_k(X^{n-1}) \cong H_k(X^n)" /> である。<InlineMath math="n" /> を下げていくと、<InlineMath math="H_k(X^n) \cong H_k(X^0) = 0" />（<InlineMath math="k \ge 1" />）を得る。</p>
                <p>(3) <InlineMath math="m \ge k + 1" /> について、上の長完全系列で、<InlineMath math="H_{k+1}(X^{m+1}, X^m)" /> と <InlineMath math="H_k(X^{m+1}, X^m)" /> は、<InlineMath math="k + 1 \ne m + 1" />、<InlineMath math="k \ne m + 1" /> より、(1) から0である。よって、<InlineMath math="H_k(X^m) \to H_k(X^{m+1})" /> は同型で、<InlineMath math="X = X^N" />（<InlineMath math="N" /> は <InlineMath math="X" /> の次元）まで繰り返せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">胞体チェイン群と境界写像</h2>

            <p className="leading-relaxed">この補題から、<InlineMath math="n" /> 骨格と <InlineMath math="n - 1" /> 骨格の相対ホモロジー群は、<InlineMath math="n" /> 次元胞体の個数と同じ階数の自由アーベル群になります。これを、胞体チェイン群とします。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (胞体チェイン群)">
                <p>有限 CW 複体 <InlineMath math="X" /> に対し、<InlineMath math="n \ge 0" /> について、次のアーベル群を、<b>胞体チェイン群（cellular chain group）</b>といい、<InlineMath math="C_n^{CW}(X)" /> と書く。</p>
                <BlockMath math="C_n^{CW}(X) = H_n(X^n, X^{n-1})" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (胞体チェイン群の例)">
                <p>(1) 球面 <InlineMath math="S^n" /> の、各次元に2個ずつの胞体分割（Proposition 1.2-1）では、<InlineMath math="C_k^{CW} \cong \mathbb{Z}^2" />（<InlineMath math="0 \le k \le n" />）である。</p>
                <p>(2) 複素射影空間 <InlineMath math="\mathbb{C}P^n" /> では、<InlineMath math="C_{2k}^{CW} \cong \mathbb{Z}" />（<InlineMath math="0 \le k \le n" />）で、奇数次は0である（Proposition 1.2-3）。</p>
                <p>(3) トーラスでは、<InlineMath math="C_0^{CW} = \mathbb{Z}" />、<InlineMath math="C_1^{CW} = \mathbb{Z}^2" />、<InlineMath math="C_2^{CW} = \mathbb{Z}" /> である（Example 1.2-4）。</p>
            </ContentBox>

            <p className="leading-relaxed">基底は、特性写像から、具体的に与えられます。<InlineMath math="(D^n, S^{n-1})" /> の相対ホモロジー群 <InlineMath math="H_n(D^n, S^{n-1}) \cong \mathbb{Z}" /> の生成元として、恒等写像の類 <InlineMath math="[\iota_n]" /> をとります（Lemma 4.2-1。<InlineMath math="D^n" /> は <InlineMath math="\Delta^n" /> と同相）。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (胞体チェイン群の基底)">
                <p><InlineMath math="n" /> 次元胞体 <InlineMath math="e^n_\alpha" /> の特性写像を <InlineMath math="\Phi_\alpha : (D^n, S^{n-1}) \to (X^n, X^{n-1})" /> とする。このとき、次の元は、<InlineMath math="C_n^{CW}(X)" /> の基底をなす。</p>
                <BlockMath math="g_\alpha = (\Phi_\alpha)_* [\iota_n] \qquad (\alpha \in A_n)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \Phi = \bigsqcup \Phi_\alpha : \bigsqcup_\alpha (D^n_\alpha, S^{n-1}_\alpha) \to (X^n, X^{n-1})" /> は、商空間の間の同相写像を導く。両方とも良い対なので、Theorem 3.5-2 により、<InlineMath math="\Phi_*" /> は相対ホモロジー群の同型を与える。左辺は、<InlineMath math="\displaystyle \bigoplus_\alpha H_n(D^n_\alpha, S^{n-1}_\alpha)" /> で、各 <InlineMath math="[\iota_n]" /> が生成元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">境界写像は、連結準同型と、骨格の対の写像を合成して定めます。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (胞体境界写像)">
                <p><InlineMath math="n \ge 1" /> について、次の合成準同型を、<b>胞体境界写像（cellular boundary map）</b>といい、<InlineMath math="d_n : C_n^{CW}(X) \to C_{n-1}^{CW}(X)" /> と書く。</p>
                <BlockMath math="\begin{aligned} d_n : H_n(X^n, X^{n-1}) &\xrightarrow{\ \partial_n\ } H_{n-1}(X^{n-1}) \\ &\xrightarrow{\ j_{n-1}\ } H_{n-1}(X^{n-1}, X^{n-2}) \end{aligned}" />
                <p>ここで、<InlineMath math="\partial_n" /> は、対 <InlineMath math="(X^n, X^{n-1})" /> の連結準同型、<InlineMath math="j_{n-1}" /> は、対 <InlineMath math="(X^{n-1}, X^{n-2})" /> の包含写像が導く準同型である。<InlineMath math="d_0 = 0" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (胞体境界写像の例)">
                <p>(1) <InlineMath math="\mathbb{C}P^n" /> では、奇数次の胞体チェイン群が0なので、すべての <InlineMath math="d_n = 0" /> である。</p>
                <p>(2) 1次元胞体 <InlineMath math="e^1" /> の特性写像 <InlineMath math="\Phi : [-1, 1] \to X^1" /> について、<InlineMath math="\partial [\iota_1] = [1] - [-1]" /> なので、<InlineMath math="d_1(g) = [\Phi(1)] - [\Phi(-1)]" /> である（両端点の類）。円周の1つの胞体（頂点1個、辺1個）では、<InlineMath math="d_1 = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この境界写像で、胞体チェイン群が、チェイン複体になります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (胞体チェイン複体)">
                <p>すべての <InlineMath math="n" /> で、<InlineMath math="d_{n-1} \circ d_n = 0" /> である。したがって、<InlineMath math="(C_*^{CW}(X), d)" /> はチェイン複体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d_{n-1} \circ d_n = j_{n-2} \circ (\partial_{n-1} \circ j_{n-1}) \circ \partial_n" /> で、<InlineMath math="\partial_{n-1} \circ j_{n-1}" /> は、対 <InlineMath math="(X^{n-1}, X^{n-2})" /> の長完全系列（Theorem 3.4-1）の、隣り合う2つの写像の合成なので、0である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">胞体を保つ写像は、胞体チェイン複体の間の鎖写像を導きます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (胞体写像が導く鎖写像)">
                <p>連続写像 <InlineMath math="f : X \to Y" /> が、すべての <InlineMath math="n" /> で <InlineMath math="f(X^n) \subset Y^n" /> を満たす（<b>胞体写像（cellular map）</b>という）とする。対の写像 <InlineMath math="f : (X^n, X^{n-1}) \to (Y^n, Y^{n-1})" /> が導く準同型 <InlineMath math="f_\# : C_n^{CW}(X) \to C_n^{CW}(Y)" /> は、鎖写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連結準同型と包含写像が導く準同型は、対の写像に関して自然である（Proposition 3.4-1）。したがって、<InlineMath math="d_n^Y \circ f_\# = f_\# \circ d_n^X" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでの内容について、補足しておきます。</p>

            <ContentBox type="remark" title="胞体チェイン複体の見方">
                <p>胞体チェイン複体は、胞体の個数だけの生成元をもつので、単体チェイン複体より、はるかに小さなチェイン複体です。一方、境界写像 <InlineMath math="d_n" /> は、連結準同型を通して定義されているので、このままでは、具体的な計算に使えません。次の節で、<InlineMath math="d_n" /> の係数が、接着写像の写像度として計算できることを示し、第5.3節で、この複体のホモロジー群が、特異ホモロジー群と一致することを示します。無限個の胞体をもつ CW 複体にも、同じ定義が使えますが、Lemma 5.1-1 (3) の証明で、有限性を使っているので、本章では、有限 CW 複体に限ります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>骨格の相対ホモロジー <InlineMath math="H_k(X^n, X^{n-1})" /> は、<InlineMath math="k = n" /> のときだけ、<InlineMath math="\mathbb{Z}^{c_n}" /> である（Lemma 5.1-1）。</li>
                    <li>胞体チェイン群 <InlineMath math="C_n^{CW}(X) = H_n(X^n, X^{n-1})" /> は、特性写像の類を基底とする自由アーベル群である（Definition 5.1-1、Proposition 5.1-1）。</li>
                    <li>胞体境界写像は、連結準同型と包含の合成で、<InlineMath math="d^2 = 0" /> を満たす（Definition 5.1-2、Proposition 5.1-2）。</li>
                    <li>胞体写像は、胞体チェイン複体の鎖写像を導く（Proposition 5.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
