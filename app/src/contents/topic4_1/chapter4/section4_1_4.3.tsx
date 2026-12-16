import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniformBoundednessPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">残る3つの基本定理は、完備性を本質的に使います。その源がベールのカテゴリー定理です。本節の一様有界性定理は、「各点ごとに有界」という弱い仮定から、「一様に有界」という強い結論を引き出します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベールの定理と一様有界性</h2>
            <p className="leading-relaxed">ベールのカテゴリー定理（2-5 位相空間論 の Theorem 10.6-1）は、完備距離空間が内点をもたない閉集合の可算個の和にはならないことを述べます。言い換えると、閉集合の列が全体を覆えば、どれかは球を含みます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (一様有界性定理（バナッハ＝スタインハウスの定理）)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="Y" /> をノルム空間、<InlineMath math="\{T_\lambda\}_{\lambda \in \Lambda} \subset B(X,Y)" /> を作用素の族とする。すべての <InlineMath math="x \in X" /> で <InlineMath math="\displaystyle \sup_\lambda \|T_\lambda x\| < \infty" /> ならば、次が成り立つ。</p>
                <BlockMath math="\sup_{\lambda \in \Lambda} \|T_\lambda\| < \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n \in \mathbb{N}" /> に対し</p>
                <BlockMath math="A_n = \bigcap_{\lambda} \{ x \in X \mid \|T_\lambda x\| \le n \}" />
                <p>とおく。各 <InlineMath math="A_n" /> は閉集合の共通部分なので閉であり、仮定より <InlineMath math="\displaystyle X = \bigcup_n A_n" /> である。ベールの定理より、ある <InlineMath math="A_{n_0}" /> が閉球 <InlineMath math="\overline{B}(x_0, r)" /> を含む。<InlineMath math="\|z\| \le 1" /> ならば <InlineMath math="x_0 \pm rz \in A_{n_0}" /> なので</p>
                <BlockMath math="\begin{aligned} \|T_\lambda z\| &= \frac{1}{2r}\|T_\lambda(x_0 + rz) - T_\lambda(x_0 - rz)\| \\ &\le \frac{n_0 + n_0}{2r} = \frac{n_0}{r} \end{aligned}" />
                <p>となる。したがってすべての <InlineMath math="\lambda" /> で <InlineMath math="\|T_\lambda\| \le n_0/r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は<b>一様有界性原理（uniform boundedness principle）</b>とも呼ばれます。完備性の仮定は外せません。</p>

            <ContentBox type="example" title="Example 4.3-1 (完備でない場合の反例)">
                <p><InlineMath math="X = c_{00}" />（一様ノルム）で <InlineMath math="T_n x = n x_n" /> とする。各 <InlineMath math="x \in c_{00}" /> は有限個の成分しか <InlineMath math="0" /> でないので <InlineMath math="\displaystyle \sup_n |T_n x| < \infty" /> である。しかし <InlineMath math="\|T_n\| = n" /> は有界でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>
            <p className="leading-relaxed">第1の応用は、強収束する作用素列の極限が自動的に有界になることです。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (強収束の極限)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="T_n \in B(X,Y)" /> とし、すべての <InlineMath math="x" /> で <InlineMath math="\displaystyle Tx = \lim T_n x" /> が存在するとする。このとき <InlineMath math="\sup\|T_n\| < \infty" />、<InlineMath math="T \in B(X,Y)" /> であり、次が成り立つ。</p>
                <BlockMath math="\|T\| \le \liminf_{n\to\infty} \|T_n\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>収束列は有界なので各 <InlineMath math="x" /> で <InlineMath math="\displaystyle \sup_n\|T_n x\| < \infty" /> であり、Theorem 4.3-1 より <InlineMath math="\sup\|T_n\| < \infty" /> である。<InlineMath math="T" /> は線形で、<InlineMath math="\displaystyle \|Tx\| = \lim\|T_nx\| \le \liminf\|T_n\|\cdot\|x\|" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第2の応用は、フーリエ級数の収束に関する有名な結果です。周期 <InlineMath math="2\pi" /> の連続関数の空間を <InlineMath math="C_{\mathrm{per}}" /> とし、一様ノルムを与えます。<InlineMath math="f \in C_{\mathrm{per}}" /> のフーリエ係数 <InlineMath math="c_n" /> と、フーリエ級数の第 <InlineMath math="N" /> 部分和 <InlineMath math="S_N f" /> を次で定めます。</p>
            <BlockMath math="\begin{aligned} c_n &= \frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)e^{-int}\,dt, \\ S_N f(t) &= \sum_{n=-N}^{N} c_n e^{int} \end{aligned}" />
            <p className="leading-relaxed"><InlineMath math="t = 0" /> での値 <InlineMath math="\varphi_N(f) = S_N f(0)" /> は、<InlineMath math="\displaystyle D_N(t) = \sum_{n=-N}^{N} e^{-int}" /> を使って <InlineMath math="\displaystyle \varphi_N(f) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(t) D_N(t)\,dt" /> と書けます。<InlineMath math="D_N" /> をディリクレ核といいます。等比級数の和を計算すると、<InlineMath math="t" /> が <InlineMath math="2\pi" /> の整数倍でないとき <InlineMath math="\displaystyle D_N(t) = \frac{\sin (N + 1/2)t}{\sin (t/2)}" /> です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (フーリエ級数が発散する連続関数の存在)">
                <p><InlineMath math="t = 0" /> でフーリエ級数の部分和が有界でない <InlineMath math="f \in C_{\mathrm{per}}" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-1 (1) の証明と同じ近似により</p>
                <BlockMath math="\|\varphi_N\| = \frac{1}{2\pi}\int_{-\pi}^{\pi} |D_N(t)|\,dt" />
                <p>である。<InlineMath math="|\sin(t/2)| \le |t|/2" /> と偶関数性、変数変換 <InlineMath math="u = (N+1/2)t" /> により</p>
                <BlockMath math="\begin{aligned} \|\varphi_N\| &\ge \frac{2}{\pi}\int_0^{\pi} \frac{|\sin(N+1/2)t|}{t}\,dt \\ &= \frac{2}{\pi}\int_0^{(N+1/2)\pi} \frac{|\sin u|}{u}\,du \\ &\ge \frac{2}{\pi}\sum_{k=1}^{N} \frac{2}{k\pi} \end{aligned}" />
                <p>となる。最後は区間 <InlineMath math="[(k-1)\pi, k\pi]" /> で <InlineMath math="1/u \ge 1/(k\pi)" /> と <InlineMath math="\int |\sin u| = 2" /> を使った。右辺は <InlineMath math="N \to \infty" /> で発散する。したがって <InlineMath math="\displaystyle \sup_N \|\varphi_N\| = \infty" /> であり、Theorem 4.3-1 の対偶より、<InlineMath math="\displaystyle \sup_N |\varphi_N(f)| = \infty" /> となる <InlineMath math="f \in C_{\mathrm{per}}" /> がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この証明は、そのような関数が存在することを示すだけで、具体的な式は与えません。第3の応用は、弱い意味の有界性です。</p>

            <ContentBox type="corollary" title="Corollary 4.3-2 (弱有界集合は有界)">
                <p><InlineMath math="X" /> をノルム空間、<InlineMath math="A \subset X" /> とする。すべての <InlineMath math="F \in X^*" /> で <InlineMath math="\displaystyle \sup_{a \in A}|F(a)| < \infty" /> ならば、<InlineMath math="A" /> はノルムで有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in A" /> に対し <InlineMath math="J_a : X^* \to \mathbb{K}" /> を <InlineMath math="J_a F = F(a)" /> と定める。Corollary 4.2-1 (2) より <InlineMath math="\|J_a\| = \|a\|" /> である。<InlineMath math="X^*" /> はバナッハ空間（Theorem 3.2-1）で、仮定は族 <InlineMath math="\{J_a\}" /> の各点有界性である。Theorem 4.3-1 より <InlineMath math="\displaystyle \sup_{a}\|a\| < \infty" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、数列の和の収束性を調べる問題に使ってみます。</p>

            <ContentBox type="example" title="Example 4.3-2 (定理の使い方)">
                <p>数列 <InlineMath math="(a_n)" /> が、すべての <InlineMath math="x \in \ell^2" /> で <InlineMath math="\displaystyle \sum a_n x_n" /> が収束するという性質をもつとする。<InlineMath math="\displaystyle \varphi_N(x) = \sum_{n \le N} a_n x_n" /> は有界で <InlineMath math="\displaystyle \|\varphi_N\| = (\sum_{n\le N}|a_n|^2)^{1/2}" /> である。各点収束するので Corollary 4.3-1 より <InlineMath math="\sup\|\varphi_N\| < \infty" /> となり、<InlineMath math="(a_n) \in \ell^2" /> が従う。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="特異性の凝集">
                <p>一様有界性定理の対偶は、「ノルムが非有界な作用素列に対して、値が発散する点がある」という形です。ベールの定理を使うと、そのような点は例外ではなく、可算個の閉じた薄い集合を除くほとんどすべて（位相的な意味で）を占めることもわかります。この現象は特異性の凝集と呼ばれます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>バナッハ空間上の作用素族は、各点で有界なら作用素ノルムが一様に有界である（Theorem 4.3-1）。</li>
                    <li>強収束の極限は有界作用素になる（Corollary 4.3-1）。</li>
                    <li>フーリエ級数が1点で発散する連続関数が存在する（Theorem 4.3-2）。</li>
                    <li>すべての汎関数で有界な集合は、ノルム有界である（Corollary 4.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
