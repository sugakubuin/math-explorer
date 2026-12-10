import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CellularBoundaryFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節で定めた胞体境界写像 <InlineMath math="d_n" /> は、連結準同型を使って定義されていました。本節では、<InlineMath math="d_n" /> の係数が、接着写像と胞体の位置関係から決まる整数、すなわち、球面から球面への写像の写像度であることを示します。この胞体境界公式によって、胞体チェイン複体は、胞体の接着の仕方だけから、具体的に書き下せるようになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">胞体境界公式</h2>

            <p className="leading-relaxed">以下、<InlineMath math="n \ge 2" /> とし、<InlineMath math="X" /> を有限 CW 複体とします。<InlineMath math="n" /> 次元胞体 <InlineMath math="e^n_\alpha" /> の接着写像を <InlineMath math="\varphi_\alpha : S^{n-1} \to X^{n-1}" />、<InlineMath math="(n-1)" /> 次元胞体 <InlineMath math="e^{n-1}_\beta" /> の特性写像を <InlineMath math="\Phi_\beta" /> とします。<InlineMath math="X^{n-1}" /> から、<InlineMath math="e^{n-1}_\beta" /> 以外の部分をつぶした商空間は、<InlineMath math="D^{n-1}/S^{n-2}" /> と同相で、<InlineMath math="S^{n-1}" /> とも同相です。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (付着次数)">
                <p><InlineMath math="Q_\beta = X^{n-1} / (X^{n-1} \setminus \Phi_\beta(\mathrm{int}\, D^{n-1}))" /> とおく。<InlineMath math="\Phi_\beta" /> が導く同相写像 <InlineMath math="\bar{\Phi}_\beta : D^{n-1}/S^{n-2} \to Q_\beta" /> と、<InlineMath math="[\iota_{n-1}]" /> の像を、<InlineMath math="\partial [\iota_n]" /> にうつすような同相写像 <InlineMath math="D^{n-1}/S^{n-2} \cong S^{n-1}" /> によって、<InlineMath math="Q_\beta \cong S^{n-1}" /> と同一視する。商写像を <InlineMath math="q_\beta : X^{n-1} \to Q_\beta" /> として、次の合成写像 <InlineMath math="S^{n-1} \to S^{n-1}" /> の写像度を、<b>付着次数（attaching degree）</b>といい、<InlineMath math="d_{\alpha\beta}" /> と書く。</p>
                <BlockMath math="S^{n-1} \xrightarrow{\ \varphi_\alpha\ } X^{n-1} \xrightarrow{\ q_\beta\ } Q_\beta \cong S^{n-1}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (付着次数の例)">
                <p><InlineMath math="n" /> 次元胞体 <InlineMath math="e^n" /> を、<InlineMath math="X^{n-1} = S^{n-1}" />（0次元胞体1個と、<InlineMath math="(n-1)" /> 次元胞体1個）に、次数 <InlineMath math="m" /> の写像 <InlineMath math="\varphi : S^{n-1} \to S^{n-1}" /> で接着すると、<InlineMath math="Q = S^{n-1}/\mathrm{pt} = S^{n-1}" /> で、<InlineMath math="d = \deg \varphi = m" /> である。例えば、<InlineMath math="n = 2" /> で <InlineMath math="\varphi(z) = z^m" /> とした空間は、<InlineMath math="m = 2" /> のとき実射影平面である。</p>
            </ContentBox>

            <p className="leading-relaxed">この係数が、胞体境界写像の係数と一致することが、次の定理の内容です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (胞体境界公式)">
                <p><InlineMath math="n \ge 2" /> のとき、<InlineMath math="C_n^{CW}(X)" /> の基底 <InlineMath math="g_\alpha" /> について、次が成り立つ。</p>
                <BlockMath math="d_n(g_\alpha) = \sum_{\beta} d_{\alpha\beta}\, g_\beta" />
                <p>ここで、和は <InlineMath math="(n-1)" /> 次元胞体 <InlineMath math="e^{n-1}_\beta" /> の全体にわたる。<InlineMath math="n = 1" /> のときは、<InlineMath math="d_1(g_\alpha) = [\Phi_\alpha(1)] - [\Phi_\alpha(-1)]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 1" /> は、Example 5.1-2 (2) で示した。<InlineMath math="n \ge 2" /> とする。<InlineMath math="g_\alpha = (\Phi_\alpha)_*[\iota_n]" /> と、連結準同型の自然性（Proposition 3.4-1）から、次を得る。</p>
                <BlockMath math="\partial_n g_\alpha = (\varphi_\alpha)_* \partial [\iota_n]" />
                <p>ここで、<InlineMath math="\partial [\iota_n] \in H_{n-1}(S^{n-1})" /> は生成元 <InlineMath math="u" /> である（Lemma 4.2-1）。よって、<InlineMath math="d_n(g_\alpha) = j_{n-1} (\varphi_\alpha)_* u" /> である。</p>
                <p><InlineMath math="C_{n-1}^{CW}(X)" /> は、基底 <InlineMath math="g_\beta" /> をもつ。商写像 <InlineMath math="q_\beta" /> は、<InlineMath math="X^{n-1}" /> のうち、<InlineMath math="e_\beta" /> 以外の <InlineMath math="(n-1)" /> 次元胞体と、<InlineMath math="X^{n-2}" /> を1点につぶすので、<InlineMath math="(q_\beta)_* \circ j_{n-1}" /> は、<InlineMath math="\displaystyle C_{n-1}^{CW}(X) \cong \bigoplus_\gamma H_{n-1}(D^{n-1}_\gamma, S^{n-2}_\gamma)" /> から、<InlineMath math="\beta" /> 成分への射影と同一視される（Proposition 5.1-1 の証明の同型による）。したがって、<InlineMath math="d_n(g_\alpha)" /> の <InlineMath math="g_\beta" /> の係数は、<InlineMath math="(q_\beta \circ \varphi_\alpha)_* u = d_{\alpha\beta}\, u" /> の係数、すなわち <InlineMath math="d_{\alpha\beta}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">胞体境界公式を、簡単な複体に適用します。</p>

            <ContentBox type="example" title="Example 5.2-2 (モーア空間の胞体境界)">
                <p>Example 5.2-1 の複体（<InlineMath math="n = 2" />、<InlineMath math="\varphi(z) = z^m" />）は、胞体 <InlineMath math="e^0, e^1, e^2" /> をもち、<InlineMath math="d_1 = 0" />、<InlineMath math="d_2 = m" /> である。胞体チェイン複体は、<InlineMath math="0 \to \mathbb{Z} \xrightarrow{m} \mathbb{Z} \xrightarrow{0} \mathbb{Z} \to 0" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">具体的な付着次数の計算</h2>

            <p className="leading-relaxed">頂点が1個の曲面では、2次元胞体の接着写像は、辺の語で与えられ、付着次数は、語の中の各文字の指数和になります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (語による付着次数)">
                <p><InlineMath math="X^1" /> が、頂点1個と、辺 <InlineMath math="a_1, \ldots, a_m" /> からなる、円周の楔和で、2次元胞体 <InlineMath math="e^2" /> が、語 <InlineMath math="w = a_{i_1}^{\varepsilon_1} \cdots a_{i_r}^{\varepsilon_r}" />（<InlineMath math="\varepsilon_j = \pm 1" />）に沿って接着されているとする。このとき、<InlineMath math="a_k" /> に対する付着次数 <InlineMath math="d_{e^2, a_k}" /> は、<InlineMath math="w" /> の中の <InlineMath math="a_k" /> の指数和 <InlineMath math="\displaystyle \sum_{i_j = k} \varepsilon_j" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>接着写像 <InlineMath math="\varphi : S^1 \to X^1" /> は、ループ <InlineMath math="a_{i_1}^{\varepsilon_1} \cdots a_{i_r}^{\varepsilon_r}" /> である。<InlineMath math="q_k" /> で <InlineMath math="a_k" /> 以外の辺をつぶすと、<InlineMath math="a_k" /> に対応する文字だけが残り、ループ <InlineMath math="a_k^{\varepsilon_j}" />（<InlineMath math="i_j = k" />）を順に結合したものになる。Proposition 3.1-4 (3)(4) より、そのホモロジー類は、各文字の指数を足した <InlineMath math="\sum \varepsilon_j" /> 倍の、<InlineMath math="a_k" /> の類である。Proposition 4.3-3 (2) の証明と同様に、これが写像度である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">語の指数和を使って、閉曲面の胞体境界を求めます。</p>

            <ContentBox type="example" title="Example 5.2-3 (曲面の胞体境界)">
                <p>(1) トーラス：語 <InlineMath math="w = a b a^{-1} b^{-1}" /> で、<InlineMath math="a, b" /> の指数和はともに0なので、<InlineMath math="d_2 = 0" /> である。<InlineMath math="d_1 = 0" /> で、胞体チェイン複体のすべての境界写像が0になる。</p>
                <p>(2) 種数 <InlineMath math="g" /> の向き付け可能な閉曲面 <InlineMath math="\Sigma_g" />：語は、各 <InlineMath math="a_i, b_i" /> を、指数 <InlineMath math="+1" /> と <InlineMath math="-1" /> で、1回ずつ含む。よって、<InlineMath math="d_2 = 0" /> である。</p>
                <p>(3) 向き付け不可能な閉曲面 <InlineMath math="N_k" />：語 <InlineMath math="a_1 a_1 a_2 a_2 \cdots a_k a_k" /> は、各 <InlineMath math="a_i" /> を指数 <InlineMath math="+1" /> で2回含む。よって、<InlineMath math="\displaystyle d_2(g) = 2 \sum_i g_{a_i}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">球面の、各次元に2個ずつの胞体分割（Proposition 1.2-1）でも、境界の係数は計算できます。第5.4節で、実射影空間のホモロジー群を求めるのに使います。<InlineMath math="k \ge 1" /> について、<InlineMath math="\Phi_\pm : D^k \to S^k" /> の定める基底を <InlineMath math="g^k_\pm" /> とします。0次元胞体は、2点 <InlineMath math="(\pm 1, 0, \ldots, 0)" /> で、<InlineMath math="g^0_\pm" /> をその類とします。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (球面の胞体境界の係数)">
                <p>対蹠写像を <InlineMath math="a(x) = -x" /> とする。このとき、<InlineMath math="k \ge 2" /> で、次が成り立つ。</p>
                <p>(1) <InlineMath math="d_k g^k_+ = \alpha_k\, g^{k-1}_+ + \beta_k\, g^{k-1}_-" />、<InlineMath math="\alpha_k, \beta_k \in \{1, -1\}" /></p>
                <p>(2) <InlineMath math="a_\# g^k_+ = (-1)^k g^k_-" />、<InlineMath math="a_\# g^k_- = (-1)^k g^k_+" /></p>
                <p>(3) <InlineMath math="d_k g^k_- = -(\alpha_k\, g^{k-1}_- + \beta_k\, g^{k-1}_+)" /></p>
                <p><InlineMath math="k = 1" /> では、<InlineMath math="d_1 g^1_+ = g^0_+ - g^0_-" />、<InlineMath math="d_1 g^1_- = g^0_+ - g^0_-" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Phi_+" /> の接着写像は、包含 <InlineMath math="S^{k-1} \to S^{k-1}" />（恒等写像）である。<InlineMath math="Q_\pm" /> への商写像は、<InlineMath math="S^{k-1}" /> の、開半球 <InlineMath math="\Phi_\pm(\mathrm{int}\, D^{k-1})" /> の補集合（閉半球 <InlineMath math="C" />）を1点につぶす写像である。<InlineMath math="C" /> は可縮なので、<InlineMath math="H_{k-1}(S^{k-1}) \to H_{k-1}(S^{k-1}, C) \cong \tilde{H}_{k-1}(S^{k-1}/C)" /> は、同型である（Theorem 3.4-1、Proposition 3.2-2、Theorem 3.5-2）。よって、付着次数は <InlineMath math="\pm 1" /> で、Theorem 5.2-1 を使う。</p>
                <p>(2) <InlineMath math="a \circ \Phi_+ (y) = (-y, -\sqrt{1 - |y|^2}) = \Phi_-(-y)" /> なので、<InlineMath math="a \circ \Phi_+ = \Phi_- \circ a_D" />（<InlineMath math="a_D : D^k \to D^k" />、<InlineMath math="y \mapsto -y" />）である。<InlineMath math="a_D" /> が <InlineMath math="H_k(D^k, S^{k-1})" /> に及ぼす作用は、<InlineMath math="\partial" /> を通して、<InlineMath math="a|_{S^{k-1}}" /> の写像度 <InlineMath math="(-1)^k" /> と同じである（Proposition 4.3-4）。よって <InlineMath math="a_\# g^k_+ = (-1)^k g^k_-" /> である。<InlineMath math="a^2 = \mathrm{id}" /> から、もう一方も従う。</p>
                <p>(3) 胞体写像 <InlineMath math="a" /> は、鎖写像を導く（Proposition 5.1-3）ので、(1)(2) より、<InlineMath math="d g^k_- = (-1)^k d\, a_\# g^k_+ = (-1)^k a_\# (\alpha_k g^{k-1}_+ + \beta_k g^{k-1}_-) = (-1)^k (-1)^{k-1} (\alpha_k g^{k-1}_- + \beta_k g^{k-1}_+)" /> である。</p>
                <p><InlineMath math="k = 1" /> のとき、<InlineMath math="\Phi_\pm : [-1, 1] \to S^1" /> は、ともに <InlineMath math="(-1, 0)" /> から <InlineMath math="(1, 0)" /> へ向かう弧なので、Example 5.1-2 (2) より、<InlineMath math="d_1 g^1_\pm = g^0_+ - g^0_-" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">符号について、注意しておきます。</p>

            <ContentBox type="remark" title="符号の取り扱い">
                <p>胞体境界公式の係数は、特性写像による基底の向きの取り方に依存します。基底を取り替えると、係数の符号が変わりますが、胞体チェイン複体として同型で、ホモロジー群は変わりません。第5.4節では、ホモロジー群の同型類を求めるために、符号の厳密な値が必要になる場面は、わずかです。球面の場合は、<InlineMath math="d^2 = 0" /> と、(2) の対称性から、符号が決まります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>付着次数 <InlineMath math="d_{\alpha\beta}" /> は、接着写像と、胞体 <InlineMath math="e_\beta" /> 以外をつぶす写像の合成の写像度である（Definition 5.2-1）。</li>
                    <li>胞体境界公式：<InlineMath math="\displaystyle d_n(g_\alpha) = \sum_\beta d_{\alpha\beta} g_\beta" />（Theorem 5.2-1）。</li>
                    <li>頂点が1個の曲面では、付着次数は、辺の語の指数和である（Proposition 5.2-1）。</li>
                    <li>球面の各次元2胞体の分割では、境界の係数が <InlineMath math="\pm 1" /> で、対蹠写像との関係が決まる（Proposition 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
