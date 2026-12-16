import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_9_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節での幾何学的な直観を厳密な定理として定式化したものが<strong>逆写像定理</strong>です。
                これは解析学において非常に強力な定理であり、方程式の解の存在や座標変換の正当性を担保します。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">縮小写像の原理</h2>

            <p>
                逆写像定理の証明の鍵になるのは、「写像を繰り返し適用すると不動点に収束する」という縮小写像の原理です。非線形な方程式を解くという問題を、不動点を求める問題に言い換えて、反復で解を構成します。まずこの原理を準備します。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (縮小写像の原理（バナッハの不動点定理）)">
                <p><InlineMath math="X \subset \mathbb{R}^n" /> を空でない閉集合とし、<InlineMath math="T: X \to X" /> が、ある定数 <InlineMath math="0 \le k < 1" /> に対して</p>
                <BlockMath math="\|T(\boldsymbol{x}) - T(\boldsymbol{y})\| \le k\|\boldsymbol{x} - \boldsymbol{y}\| \quad (\boldsymbol{x}, \boldsymbol{y} \in X)" />
                <p className="mt-2">をみたすとする。このとき、<InlineMath math="T(\boldsymbol{x}^*) = \boldsymbol{x}^*" /> をみたす <InlineMath math="\boldsymbol{x}^* \in X" /> がただ1つ存在する。さらに、任意の <InlineMath math="\boldsymbol{x}_0 \in X" /> から <InlineMath math="\boldsymbol{x}_{m+1} = T(\boldsymbol{x}_m)" /> で定めた点列は <InlineMath math="\boldsymbol{x}^*" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{x}_0 \in X" /> を任意に取り、<InlineMath math="\boldsymbol{x}_{m+1} = T(\boldsymbol{x}_m)" /> とおく。縮小性より <InlineMath math="\|\boldsymbol{x}_{m+1} - \boldsymbol{x}_m\| \le k\|\boldsymbol{x}_m - \boldsymbol{x}_{m-1}\|" /> であるから、<InlineMath math="\|\boldsymbol{x}_{m+1} - \boldsymbol{x}_m\| \le k^m\|\boldsymbol{x}_1 - \boldsymbol{x}_0\|" /> が成り立つ。<InlineMath math="m < m'" /> のとき、三角不等式と等比級数の和より</p>
                <BlockMath math="\begin{aligned} \|\boldsymbol{x}_{m'} - \boldsymbol{x}_m\| &\le \sum_{j=m}^{m'-1}k^j\|\boldsymbol{x}_1 - \boldsymbol{x}_0\| \\ &\le \frac{k^m}{1 - k}\|\boldsymbol{x}_1 - \boldsymbol{x}_0\| \end{aligned}" />
                <p className="mt-2">を得る。右辺は <InlineMath math="m \to \infty" /> で <InlineMath math="0" /> に収束するので、<InlineMath math="\{\boldsymbol{x}_m\}" /> はコーシー列である。<InlineMath math="\mathbb{R}^n" /> は完備であるから、<InlineMath math="\{\boldsymbol{x}_m\}" /> はある点 <InlineMath math="\boldsymbol{x}^*" /> に収束し、<InlineMath math="X" /> は閉集合であるから <InlineMath math="\boldsymbol{x}^* \in X" /> である。<InlineMath math="T" /> は（リプシッツ連続なので）連続であるから、<InlineMath math="\boldsymbol{x}_{m+1} = T(\boldsymbol{x}_m)" /> の両辺で <InlineMath math="m \to \infty" /> とすると <InlineMath math="\boldsymbol{x}^* = T(\boldsymbol{x}^*)" /> を得る。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="\boldsymbol{x}^*, \boldsymbol{y}^*" /> がともに不動点ならば、<InlineMath math="\|\boldsymbol{x}^* - \boldsymbol{y}^*\| = \|T(\boldsymbol{x}^*) - T(\boldsymbol{y}^*)\| \le k\|\boldsymbol{x}^* - \boldsymbol{y}^*\|" /> であり、<InlineMath math="k < 1" /> より <InlineMath math="\|\boldsymbol{x}^* - \boldsymbol{y}^*\| = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                縮小写像の原理を、1変数の方程式に適用してみます。反復によって実際に解が求まる様子が分かります。
            </p>

            <ContentBox type="example" title={<span>Example 9.2-1 (方程式 <InlineMath math="x = \cos x" /> の解)</span>}>
                <p><InlineMath math="T(x) = \cos x" /> は、<InlineMath math="[0,1]" /> から <InlineMath math="[\cos 1, 1] \subset [0,1]" /> への写像である。平均値の定理より、<InlineMath math="x, y \in [0,1]" /> に対して <InlineMath math="\displaystyle |T(x) - T(y)| \le \sup_{[0,1]}|\sin t|\,|x - y| = \sin 1\,|x - y|" /> であり、<InlineMath math="\sin 1 \approx 0.841 < 1" /> であるから、<InlineMath math="T" /> は縮小写像である。よって縮小写像の原理より、<InlineMath math="x = \cos x" /> は <InlineMath math="[0,1]" /> にただ1つの解をもつ。<InlineMath math="x_0 = 1" /> から反復すると <InlineMath math="x_1 \approx 0.5403" />、<InlineMath math="x_2 \approx 0.8576" />、<InlineMath math="x_3 \approx 0.6543" />、<InlineMath math="x_4 \approx 0.7935" />、<InlineMath math="x_5 \approx 0.7014" />、<InlineMath math="\dots" /> と振動しながら、解 <InlineMath math="0.7390\cdots" /> に収束していく。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆写像定理</h2>

            <p>
                まずは定理の主張を正確に述べます。ヤコビアンが非零であるという一点での性質が、その点の「ある開近傍」における全単射性と、逆写像の微分可能性を導くという驚くべき結果です。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-2 (逆写像定理)">
                <p>
                    <InlineMath math="D \subset \mathbb{R}^n" /> を開集合とし、写像 <InlineMath math="\mathbf{f}: D \to \mathbb{R}^n" /> は <InlineMath math="C^1" /> 級であるとする。
                </p>
                <p className="mt-2">
                    ある点 <InlineMath math="\mathbf{a} \in D" /> において、<InlineMath math="\mathbf{f}" /> のヤコビ行列 <InlineMath math="J_{\mathbf{f}}(\mathbf{a})" /> の行列式（ヤコビアン）が非零であるとする。すなわち、
                </p>
                <BlockMath math="\det J_{\mathbf{f}}(\mathbf{a}) \neq 0" />
                <p className="mt-2">
                    このとき、点 <InlineMath math="\mathbf{a}" /> の開近傍 <InlineMath math="U \subset D" /> と、点 <InlineMath math="\mathbf{b} = \mathbf{f}(\mathbf{a})" /> の開近傍 <InlineMath math="V \subset \mathbb{R}^n" /> が存在して、次の性質を満たす：
                </p>
                <ol className="list-decimal list-inside mt-2 space-y-1">
                    <li><InlineMath math="\mathbf{f}" /> を <InlineMath math="U" /> に制限した写像 <InlineMath math="\mathbf{f}|_U : U \to V" /> は<strong>全単射（微分同相写像）</strong>である。</li>
                    <li>逆写像 <InlineMath math="\mathbf{g} = (\mathbf{f}|_U)^{-1} : V \to U" /> もまた <InlineMath math="C^1" /> 級である。</li>
                    <li>任意の <InlineMath math="\mathbf{y} \in V" /> （対応する <InlineMath math="\mathbf{x} = \mathbf{g}(\mathbf{y}) \in U" />）において、逆写像のヤコビ行列は元の写像のヤコビ行列の逆行列となる：
                        <BlockMath math="J_{\mathbf{g}}(\mathbf{y}) = \big[ J_{\mathbf{f}}(\mathbf{x}) \big]^{-1}" />
                    </li>
                </ol>
            </ContentBox>

            <p>
                定理の主張を理解するために、具体的な関数に適用してみましょう。特に「局所的」な全単射性であることに注意が必要です。
            </p>

            <ContentBox type="example" title="Example 9.2-2">
                <p>
                    <InlineMath math="\mathbb{R}^2" /> から <InlineMath math="\mathbb{R}^2" /> への写像 <InlineMath math="\mathbf{f}(r, \theta) = (r \cos \theta, r \sin \theta)" /> を考える。これは極座標から直交座標への変換である。
                </p>
                <p className="mt-2">
                    ヤコビ行列は次のようになる。
                </p>
                <BlockMath math="J_{\mathbf{f}}(r, \theta) = \begin{pmatrix} \cos \theta & -r \sin \theta \\ \sin \theta & r \cos \theta \end{pmatrix}" />
                <p className="mt-2">
                    ヤコビアンは <InlineMath math="\det J_{\mathbf{f}}(r, \theta) = r(\cos^2 \theta + \sin^2 \theta) = r" /> となる。
                </p>
                <p className="mt-2">
                    したがって、<InlineMath math="r \neq 0" /> である任意の点 <InlineMath math="(r_0, \theta_0)" /> においてヤコビアンは非零である。Theorem 9.2-2 より、この点の周りのある開近傍では <InlineMath math="\mathbf{f}" /> は全単射となり、<InlineMath math="C^1" /> 級の逆写像が存在する。
                </p>
                <p className="mt-2">
                    しかし、<InlineMath math="\mathbf{f}" /> は大域的には全単射ではない。なぜなら、<InlineMath math="\mathbf{f}(r, \theta) = \mathbf{f}(r, \theta + 2\pi)" /> が成り立つからである。逆写像定理が保証するのは、あくまでヤコビアンが非零となる点の<strong>局所的な</strong>開近傍における全単射性である。
                </p>
            </ContentBox>

            <p>
                この定理の厳密な証明は、解析学における重要な手法である「バナッハの不動点定理（縮小写像の原理）」を用いて行われます。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>縮小写像の原理（Theorem 9.2-1）を用いる。まず、<InlineMath math="A = J_{\boldsymbol{f}}(\boldsymbol{a})" /> が単位行列で <InlineMath math="\boldsymbol{a} = \boldsymbol{0}" />、<InlineMath math="\boldsymbol{f}(\boldsymbol{0}) = \boldsymbol{0}" /> の場合に帰着する。</p>
                <p className="mt-2">簡単化。<InlineMath math="\tilde{\boldsymbol{f}}(\boldsymbol{x}) = A^{-1}\big(\boldsymbol{f}(\boldsymbol{a} + \boldsymbol{x}) - \boldsymbol{f}(\boldsymbol{a})\big)" /> とおくと、<InlineMath math="\tilde{\boldsymbol{f}}" /> は <InlineMath math="C^1" /> 級で <InlineMath math="\tilde{\boldsymbol{f}}(\boldsymbol{0}) = \boldsymbol{0}" />、<InlineMath math="J_{\tilde{\boldsymbol{f}}}(\boldsymbol{0}) = A^{-1}A = I" /> をみたす。<InlineMath math="\boldsymbol{f}" /> は <InlineMath math="\tilde{\boldsymbol{f}}" /> に平行移動と正則な線形写像を合成したものであるから、<InlineMath math="\tilde{\boldsymbol{f}}" /> について定理が成り立てば <InlineMath math="\boldsymbol{f}" /> についても成り立つ。以下、<InlineMath math="\boldsymbol{f}" /> を <InlineMath math="\tilde{\boldsymbol{f}}" /> とみなして、<InlineMath math="\boldsymbol{a} = \boldsymbol{0}" />、<InlineMath math="\boldsymbol{f}(\boldsymbol{0}) = \boldsymbol{0}" />、<InlineMath math="J_{\boldsymbol{f}}(\boldsymbol{0}) = I" /> とする。</p>
                <p className="mt-2">縮小性の確保。<InlineMath math="\boldsymbol{h}(\boldsymbol{x}) = \boldsymbol{x} - \boldsymbol{f}(\boldsymbol{x})" /> とおくと、<InlineMath math="J_{\boldsymbol{h}}(\boldsymbol{0}) = O" /> である。<InlineMath math="J_{\boldsymbol{h}}" /> と <InlineMath math="\det J_{\boldsymbol{f}}" /> は連続であるから、<InlineMath math="r > 0" /> を十分小さく取り、閉球 <InlineMath math="\overline{B} = \overline{B_r(\boldsymbol{0})} \subset D" /> の上で <InlineMath math="\|J_{\boldsymbol{h}}(\boldsymbol{x})\| \le \dfrac{1}{2}" />（作用素ノルム）かつ <InlineMath math="\det J_{\boldsymbol{f}}(\boldsymbol{x}) \neq 0" /> とできる。閉球は凸であるから、ベクトル値関数の平均値の不等式により、<InlineMath math="\boldsymbol{x}_1, \boldsymbol{x}_2 \in \overline{B}" /> に対して</p>
                <BlockMath math="\|\boldsymbol{h}(\boldsymbol{x}_1) - \boldsymbol{h}(\boldsymbol{x}_2)\| \le \frac{1}{2}\|\boldsymbol{x}_1 - \boldsymbol{x}_2\| \tag{1}" />
                <p className="mt-2">が成り立つ。</p>
                <p className="mt-2">全単射性。<InlineMath math="\|\boldsymbol{y}\| \le \dfrac{r}{2}" /> をみたす <InlineMath math="\boldsymbol{y}" /> に対して <InlineMath math="\Phi_{\boldsymbol{y}}(\boldsymbol{x}) = \boldsymbol{y} + \boldsymbol{h}(\boldsymbol{x})" /> とおく。方程式 <InlineMath math="\boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{y}" /> は <InlineMath math="\Phi_{\boldsymbol{y}}(\boldsymbol{x}) = \boldsymbol{x}" /> と同値である。<InlineMath math="\boldsymbol{h}(\boldsymbol{0}) = \boldsymbol{0}" /> と式 (1) より、<InlineMath math="\boldsymbol{x} \in \overline{B}" /> に対して</p>
                <BlockMath math="\|\Phi_{\boldsymbol{y}}(\boldsymbol{x})\| \le \|\boldsymbol{y}\| + \|\boldsymbol{h}(\boldsymbol{x}) - \boldsymbol{h}(\boldsymbol{0})\| \le \frac{r}{2} + \frac{1}{2}r = r" />
                <p className="mt-2">であるから、<InlineMath math="\Phi_{\boldsymbol{y}}" /> は <InlineMath math="\overline{B}" /> を自分自身に写し、式 (1) より縮小定数 <InlineMath math="\dfrac{1}{2}" /> の縮小写像である。縮小写像の原理（Theorem 9.2-1）より、<InlineMath math="\Phi_{\boldsymbol{y}}" /> は <InlineMath math="\overline{B}" /> にただ1つの不動点 <InlineMath math="\boldsymbol{x}" /> をもつ。すなわち <InlineMath math="\boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{y}" /> をみたす <InlineMath math="\boldsymbol{x} \in \overline{B}" /> がただ1つ存在する。さらに <InlineMath math="\|\boldsymbol{x}\| \le \|\boldsymbol{y}\| + \dfrac{1}{2}\|\boldsymbol{x}\|" /> より <InlineMath math="\|\boldsymbol{x}\| \le 2\|\boldsymbol{y}\|" /> であるから、<InlineMath math="\|\boldsymbol{y}\| < \dfrac{r}{2}" /> ならば <InlineMath math="\|\boldsymbol{x}\| < r" /> である。</p>
                <p className="mt-2">そこで <InlineMath math="V = B_{r/2}(\boldsymbol{0})" />、<InlineMath math="U = B_r(\boldsymbol{0}) \cap \boldsymbol{f}^{-1}(V)" /> とおく。<InlineMath math="\boldsymbol{f}" /> は連続であるから <InlineMath math="U" /> は開集合であり、上の議論から <InlineMath math="\boldsymbol{f}: U \to V" /> は全単射である。その逆写像を <InlineMath math="\boldsymbol{g}: V \to U" /> とする。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{g}" /> の連続性。式 (1) より、<InlineMath math="\boldsymbol{x}_1, \boldsymbol{x}_2 \in \overline{B}" /> に対して <InlineMath math="\|\boldsymbol{f}(\boldsymbol{x}_1) - \boldsymbol{f}(\boldsymbol{x}_2)\| \ge \|\boldsymbol{x}_1 - \boldsymbol{x}_2\| - \|\boldsymbol{h}(\boldsymbol{x}_1) - \boldsymbol{h}(\boldsymbol{x}_2)\| \ge \dfrac{1}{2}\|\boldsymbol{x}_1 - \boldsymbol{x}_2\|" /> である。したがって</p>
                <BlockMath math="\|\boldsymbol{g}(\boldsymbol{y}_1) - \boldsymbol{g}(\boldsymbol{y}_2)\| \le 2\|\boldsymbol{y}_1 - \boldsymbol{y}_2\| \tag{2}" />
                <p className="mt-2">であり、<InlineMath math="\boldsymbol{g}" /> は連続である。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{g}" /> の微分可能性。<InlineMath math="\boldsymbol{y} \in V" />、<InlineMath math="\boldsymbol{x} = \boldsymbol{g}(\boldsymbol{y})" /> とし、<InlineMath math="\boldsymbol{k} \neq \boldsymbol{0}" /> を <InlineMath math="\boldsymbol{y} + \boldsymbol{k} \in V" /> となるように取る。<InlineMath math="\boldsymbol{\ell} = \boldsymbol{g}(\boldsymbol{y} + \boldsymbol{k}) - \boldsymbol{g}(\boldsymbol{y})" /> とおくと、式 (2) より <InlineMath math="\boldsymbol{\ell} \neq \boldsymbol{0}" /> かつ <InlineMath math="\|\boldsymbol{\ell}\| \le 2\|\boldsymbol{k}\|" /> であり、<InlineMath math="\boldsymbol{k} \to \boldsymbol{0}" /> のとき <InlineMath math="\boldsymbol{\ell} \to \boldsymbol{0}" /> である。<InlineMath math="\boldsymbol{f}" /> の <InlineMath math="\boldsymbol{x}" /> での全微分可能性より</p>
                <BlockMath math="\begin{aligned} \boldsymbol{k} &= \boldsymbol{f}(\boldsymbol{x} + \boldsymbol{\ell}) - \boldsymbol{f}(\boldsymbol{x}) \\ &= J_{\boldsymbol{f}}(\boldsymbol{x})\boldsymbol{\ell} + \boldsymbol{\rho}(\boldsymbol{\ell}), \\ &\frac{\|\boldsymbol{\rho}(\boldsymbol{\ell})\|}{\|\boldsymbol{\ell}\|} \to 0 \quad (\boldsymbol{\ell} \to \boldsymbol{0}) \end{aligned}" />
                <p className="mt-2">と書ける。<InlineMath math="J_{\boldsymbol{f}}(\boldsymbol{x})" /> は正則であるから、<InlineMath math="\boldsymbol{\ell} = J_{\boldsymbol{f}}(\boldsymbol{x})^{-1}\boldsymbol{k} - J_{\boldsymbol{f}}(\boldsymbol{x})^{-1}\boldsymbol{\rho}(\boldsymbol{\ell})" /> であり、<InlineMath math="\|\boldsymbol{\ell}\| \le 2\|\boldsymbol{k}\|" /> より</p>
                <BlockMath math="\begin{aligned} &\frac{\|J_{\boldsymbol{f}}(\boldsymbol{x})^{-1}\boldsymbol{\rho}(\boldsymbol{\ell})\|}{\|\boldsymbol{k}\|} \\ &\le 2\,\|J_{\boldsymbol{f}}(\boldsymbol{x})^{-1}\|\,\frac{\|\boldsymbol{\rho}(\boldsymbol{\ell})\|}{\|\boldsymbol{\ell}\|} \\ &\to 0 \quad (\boldsymbol{k} \to \boldsymbol{0}) \end{aligned}" />
                <p className="mt-2">となる。よって <InlineMath math="\boldsymbol{g}" /> は <InlineMath math="\boldsymbol{y}" /> で微分可能であり、<InlineMath math="J_{\boldsymbol{g}}(\boldsymbol{y}) = J_{\boldsymbol{f}}(\boldsymbol{g}(\boldsymbol{y}))^{-1}" /> が成り立つ。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{g}" /> の連続微分可能性。<InlineMath math="\boldsymbol{y} \mapsto J_{\boldsymbol{f}}(\boldsymbol{g}(\boldsymbol{y}))" /> は連続な合成であり、逆行列の各成分は（余因子行列と行列式による表示から）行列の成分の連続関数であるから、<InlineMath math="\boldsymbol{y} \mapsto J_{\boldsymbol{g}}(\boldsymbol{y})" /> は連続である。したがって <InlineMath math="\boldsymbol{g}" /> は <InlineMath math="C^1" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明で見たように、逆写像定理は縮小写像の原理から従います。次の例は、複素指数関数に対応する写像です。
            </p>

            <ContentBox type="example" title="Example 9.2-3 (指数関数に対応する写像)">
                <p><InlineMath math="\boldsymbol{f}(x, y) = (e^x\cos y, e^x\sin y)" /> を考える。ヤコビ行列は</p>
                <BlockMath math="J_{\boldsymbol{f}} = e^x\begin{pmatrix} \cos y & -\sin y \\ \sin y & \cos y \end{pmatrix}" />
                <p className="mt-2">であり、<InlineMath math="\det J_{\boldsymbol{f}} = e^{2x} > 0" /> であるから、逆写像定理より <InlineMath math="\boldsymbol{f}" /> は至る所で局所的に可逆である。実際、<InlineMath math="(u, v) = \boldsymbol{f}(x, y)" /> とすると、<InlineMath math="u^2 + v^2 = e^{2x}" /> より局所的な逆写像は <InlineMath math="(u, v) \mapsto \left(\dfrac{1}{2}\log(u^2 + v^2),\ \arg(u + iv)\right)" /> で与えられる（<InlineMath math="\arg" /> は <InlineMath math="y" /> の近くで連続に取る）。この逆写像の <InlineMath math="u" /> に関する偏微分は <InlineMath math="\dfrac{u}{u^2 + v^2} = e^{-x}\cos y" /> であり、<InlineMath math="J_{\boldsymbol{f}}^{-1}" /> の <InlineMath math="(1,1)" /> 成分 <InlineMath math="e^{-x}\cos y" /> と一致する。一方、<InlineMath math="\boldsymbol{f}(x, y + 2\pi) = \boldsymbol{f}(x, y)" /> であるから、<InlineMath math="\boldsymbol{f}" /> は大域的には単射でない。</p>
            </ContentBox>

            <p>
                逆写像定理の主張の範囲を、ここで整理しておきます。
            </p>

            <ContentBox type="remark" title="逆写像定理の主張の範囲">
                <p>逆写像定理は局所的な主張であり、<InlineMath math="\boldsymbol{f}" /> が <InlineMath math="\mathbb{R}^n" /> 全体で単射になることまでは保証しません（Example 9.2-2 と Example 9.2-3 を参照）。また、<InlineMath math="C^1" /> 級という仮定は省けません。たとえば <InlineMath math="f(x) = x + 2x^2\sin\dfrac{1}{x}" />（<InlineMath math="f(0) = 0" />）は <InlineMath math="f'(0) = 1 \neq 0" /> をみたしますが、<InlineMath math="f'(x) = 1 + 4x\sin\dfrac{1}{x} - 2\cos\dfrac{1}{x}" /> は <InlineMath math="x = \dfrac{1}{2\pi m}" /> で <InlineMath math="-1" /> に近い値をとり、<InlineMath math="0" /> のどの近傍でも単調にならないので、<InlineMath math="0" /> の近傍で逆関数をもちません。一方、<InlineMath math="\boldsymbol{f}" /> が <InlineMath math="C^k" /> 級ならば、<InlineMath math="J_{\boldsymbol{g}} = (J_{\boldsymbol{f}} \circ \boldsymbol{g})^{-1}" /> から、逆写像 <InlineMath math="\boldsymbol{g}" /> も <InlineMath math="C^k" /> 級になります。</p>
            </ContentBox>

            <p>
                最後に、定理の証明の考え方を言葉で整理しておきます。
            </p>


            <ContentBox type="remark" title="縮小写像の原理を用いた証明の構成">
                <p>
                    逆写像定理の証明には、上述の「縮小写像の原理（バナッハの不動点定理）」を用いる方法が一般的です。この方法は非常に強力で、後述するように陰関数定理や、さらには無限次元空間（バナッハ空間）上の微分方程式の解の存在定理などにも直接応用できます。
                </p>
                <p className="mt-2">
                    本質的なアイデアは、非線形な方程式 <InlineMath math="\mathbf{y} = \mathbf{f}(\mathbf{x})" /> を解く問題を、「アフィン写像（1次近似）で解いた結果に小さな補正を加える」という反復計算プロセス（不動点問題）に落とし込むことです。
                </p>
                <p className="mt-2">
                    ヤコビアンが非零であるという線形的な条件が、この反復が必ず真の解に収束すること（縮小性）を保証してくれています。つまり、局所的には非線形な写像も線形写像と「同じくらい行儀が良い」ため、線形代数の結果（正則行列の逆行列の存在）がそのまま非線形写像の局所的な逆写像の存在へと引き継がれるのです。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「逆写像定理の証明の概略」を学びました。大切な点を次に整理します。続く §9.3 では「陰関数定理との関係」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>逆写像定理は、ヤコビアンが非零である点において、局所的な <InlineMath math="C^1" /> 級の逆写像の存在を保証する。</li>
                    <li>逆写像のヤコビ行列は、元の写像のヤコビ行列の逆行列となる。</li>
                    <li>定理の証明には、非線形方程式を不動点問題に帰着させる「縮小写像の原理」が本質的な役割を果たす。</li>
                    <li>逆写像定理は縮小写像の原理から証明され、局所的な <InlineMath math="C^1" /> 級の逆写像を与えるが、大域的な単射性は保証しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
