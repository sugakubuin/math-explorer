import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OperatorConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">作用素の列が「収束する」という言葉には、いくつかの意味があります。近似の方法を評価するときは、どの意味で収束しているかを区別する必要があります。本節では3種類の収束を定義し、その強弱を例で確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3つの収束</h2>
            <p className="leading-relaxed">最も強いのは作用素ノルムによる収束です。しかし、自然な近似の多くは、各ベクトルごとにしか収束しません。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (作用素の一様収束・強収束・弱収束)">
                <p><InlineMath math="T_n, T \in B(X,Y)" /> とする。</p>
                <p>(1) <InlineMath math="\|T_n - T\| \to 0" /> のとき、<InlineMath math="T_n" /> は <InlineMath math="T" /> に<b>一様収束（uniform convergence）</b>する、または<b>ノルム収束</b>するという。</p>
                <p>(2) すべての <InlineMath math="x \in X" /> で <InlineMath math="\|T_n x - Tx\| \to 0" /> のとき、<b>強収束（strong convergence）</b>するという。</p>
                <p>(3) すべての <InlineMath math="x \in X" /> と <InlineMath math="\varphi \in Y^*" /> で</p>
                <BlockMath math="\varphi(T_n x) \to \varphi(Tx)" />
                <p>のとき、<b>弱収束（weak convergence）</b>するという。</p>
                <p>ここで <InlineMath math="Y^* = B(Y, \mathbb{K})" /> は <InlineMath math="Y" /> 上の有界線形汎関数全体である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (射影の列)">
                <p><InlineMath math="\ell^2" /> で <InlineMath math="P_n x = (x_1, \ldots, x_n, 0, \ldots)" /> とする。各 <InlineMath math="x" /> で <InlineMath math="\displaystyle \|P_n x - x\|^2 = \sum_{k>n}|x_k|^2 \to 0" /> なので <InlineMath math="P_n" /> は恒等作用素 <InlineMath math="I" /> に強収束する。しかし <InlineMath math="(P_n - I)e_{n+1} = -e_{n+1}" /> より <InlineMath math="\|P_n - I\| = 1" /> なので、一様収束はしない。</p>
            </ContentBox>
            <p className="leading-relaxed">定義から、次の関係はすぐにわかります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (収束の強弱)">
                <p>一様収束すれば強収束し、強収束すれば弱収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|T_n x - Tx\| \le \|T_n - T\|\,\|x\|" /> より第1の主張を得る。<InlineMath math="|\varphi(T_n x) - \varphi(Tx)| \le \|\varphi\|\,\|T_n x - Tx\|" /> より第2の主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆はどちらも成り立ちません。弱収束するが強収束しない例は、右シフトの反復です。</p>

            <ContentBox type="example" title="Example 3.4-2 (右シフトの反復)">
                <p><InlineMath math="\ell^2" /> の右シフト <InlineMath math="S_r" /> の <InlineMath math="n" /> 回反復 <InlineMath math="S_r^n" /> を考える。<InlineMath math="x \ne 0" /> では <InlineMath math="\|S_r^n x\| = \|x\|" /> なので、<InlineMath math="0" /> に強収束しない。一方、測度論のリースの表現定理（3-3 測度論 の Theorem 4.6-3）より <InlineMath math="\varphi \in (\ell^2)^*" /> は <InlineMath math="\displaystyle \varphi(y) = \sum y_k \overline{z_k}" />（<InlineMath math="z \in \ell^2" />）と書け、</p>
                <BlockMath math="|\varphi(S_r^n x)| \le \|x\| \Bigl(\sum_{k > n} |z_k|^2\Bigr)^{1/2} \to 0" />
                <p>となる。よって <InlineMath math="S_r^n" /> は <InlineMath math="0" /> に弱収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積と収束</h2>
            <p className="leading-relaxed">極限の計算では、収束する作用素の積がどう振る舞うかが問題になります。一様収束なら積は問題なく収束します。強収束では、一様な有界性を仮定すれば同じ結論になります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (積の強収束)">
                <p><InlineMath math="T_n, T \in B(X,Y)" />、<InlineMath math="S_n, S \in B(Y,Z)" /> とし、<InlineMath math="T_n \to T" />、<InlineMath math="S_n \to S" /> がともに強収束で、<InlineMath math="\displaystyle M = \sup_n \|S_n\| < \infty" /> とする。このとき <InlineMath math="S_n T_n" /> は <InlineMath math="ST" /> に強収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="x" /> に対して</p>
                <BlockMath math="\begin{aligned} \|S_n T_n x - STx\| &\le \|S_n (T_n x - Tx)\| \\ &\quad + \|(S_n - S)Tx\| \end{aligned}" />
                <p>であり、第1項は <InlineMath math="M\|T_n x - Tx\| \to 0" />、第2項は <InlineMath math="S_n" /> の強収束により <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="X" /> が完備なら、仮定 <InlineMath math="\sup \|S_n\| < \infty" /> は自動的に成り立ちます。これは次章の一様有界性定理です。強収束を確かめる実用的な方法は、稠密な部分集合の上で調べることです。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (稠密集合上での判定)">
                <p><InlineMath math="Y" /> をバナッハ空間、<InlineMath math="T_n \in B(X,Y)" /> は <InlineMath math="\displaystyle \sup_n \|T_n\| < \infty" /> を満たし、<InlineMath math="D \subset X" /> は稠密とする。すべての <InlineMath math="x \in D" /> で <InlineMath math="(T_n x)" /> が収束するならば、<InlineMath math="T_n" /> はある <InlineMath math="T \in B(X,Y)" /> に強収束し、</p>
                <BlockMath math="\|T\| \le \liminf_n \|T_n\|" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M = \sup\|T_n\|" /> とする。<InlineMath math="x \in X" /> と <InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="y \in D" /> を <InlineMath math="\|x - y\| < \varepsilon" /> にとると</p>
                <BlockMath math="\begin{aligned} \|T_m x - T_n x\| &\le \|T_m(x - y)\| \\ &\quad + \|T_m y - T_n y\| \\ &\quad + \|T_n(y - x)\| \\ &\le 2M\varepsilon + \|T_m y - T_n y\| \end{aligned}" />
                <p>となる。<InlineMath math="(T_n y)" /> はコーシー列なので <InlineMath math="(T_n x)" /> もコーシー列であり、<InlineMath math="Y" /> の完備性より収束する。極限を <InlineMath math="Tx" /> とすると <InlineMath math="T" /> は線形で、<InlineMath math="\displaystyle \|Tx\| = \lim\|T_n x\| \le \liminf \|T_n\| \cdot \|x\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">解析学で基本的な平行移動に、この定理の考え方を使ってみます。</p>

            <ContentBox type="example" title="Example 3.4-3 (平行移動の強連続性)">
                <p><InlineMath math="L^2(\mathbb{R})" /> で <InlineMath math="(\tau_h f)(t) = f(t - h)" /> とする。<InlineMath math="\|\tau_h\| = 1" /> である。<InlineMath math="f \in C_c(\mathbb{R})" />（コンパクト台の連続関数）では一様連続性から <InlineMath math="\tau_h f \to f" /> となり、<InlineMath math="C_c(\mathbb{R})" /> は稠密なので、<InlineMath math="h \to 0" /> で <InlineMath math="\tau_h \to I" /> は強収束する（3-3 測度論 の Corollary 4.5-1）。しかし <InlineMath math="\|\tau_h - I\|" /> は <InlineMath math="h \ne 0" /> で <InlineMath math="0" /> に近づかないので、一様収束ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="作用素の収束と半群">
                <p>Example 3.4-3 の平行移動の族は、Chapter 12 で扱う強連続半群の代表例です。時間発展を表す作用素の族は、一様収束の意味では連続にならないことが多く、強収束の意味の連続性が自然な仮定になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>作用素の収束には一様・強・弱の3種類があり、この順に弱くなる（Proposition 3.4-1）。</li>
                    <li>射影の列は強収束するが一様収束せず、右シフトの反復は弱収束するが強収束しない。</li>
                    <li>ノルムが一様有界なら、稠密集合上の収束から全体の強収束が従う（Theorem 3.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
