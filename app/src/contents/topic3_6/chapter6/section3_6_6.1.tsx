import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SymmetryAndTransformationGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ベルトラミの公式（Proposition 2.1-1）やエネルギー保存（Corollary 5.2-1）では、<InlineMath math="F" /> が <InlineMath math="x" /> を含まないことから保存量が得られました。これは「<InlineMath math="x" /> 方向にずらしても問題が変わらない」という対称性の帰結です。この章では、連続的な対称性から保存量を系統的に作るネーターの定理を扱います。この節ではその準備として、対称性を 1 パラメータ変換群として定式化します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1 パラメータ変換群</h2>

            <p className="leading-relaxed">
                平行移動や回転のように、連続なパラメータ <InlineMath math="s" /> で番号付けられ、合成するとパラメータが足し算になる変換の族を考えます。以下、未知関数を <InlineMath math="u = (u_1, \ldots, u_n)" /> とし、<InlineMath math="(x, u)" /> の空間 <InlineMath math="\mathbb{R}^{1+n}" /> の変換を扱います。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (1 パラメータ変換群と無限小生成子)">
                <p><InlineMath math="C^2" /> 級写像 <InlineMath math="\Phi : \mathbb{R} \times \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}" />、<InlineMath math="\Phi_s(z) = \Phi(s, z)" /> が</p>
                <BlockMath math="\Phi_0 = \mathrm{id}, \qquad \Phi_s \circ \Phi_t = \Phi_{s+t}" />
                <p>を満たすとき、<InlineMath math="\{\Phi_s\}" /> を <b>1 パラメータ変換群（one-parameter group of transformations）</b>という。<InlineMath math="\Phi_s(x, u) = (X_s(x, u), U_s(x, u))" /> と書き、</p>
                <BlockMath math="\begin{aligned} \xi(x, u) &= \frac{\partial X_s}{\partial s}\Big|_{s=0}, \\ \phi_k(x, u) &= \frac{\partial U_{k,s}}{\partial s}\Big|_{s=0} \end{aligned}" />
                <p>で定まるベクトル場 <InlineMath math="V = (\xi, \phi_1, \ldots, \phi_n)" /> を<b>無限小生成子（infinitesimal generator）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (基本的な変換の生成子)">
                <p><InlineMath math="n = 1" /> とする。</p>
                <p>(1) 平行移動 <InlineMath math="\Phi_s(x, u) = (x + s, u)" /> の生成子は <InlineMath math="(\xi, \phi) = (1, 0)" /> である。</p>
                <p>(2) 回転 <InlineMath math="\Phi_s(x, u) = (x\cos s - u\sin s,\ x\sin s + u\cos s)" /> を <InlineMath math="s" /> で微分して <InlineMath math="s = 0" /> とおくと、生成子は <InlineMath math="(\xi, \phi) = (-u, x)" /> である。</p>
                <p>(3) 定数 <InlineMath math="\alpha" /> に対する拡大縮小 <InlineMath math="\Phi_s(x, u) = (e^sx, e^{\alpha s}u)" /> の生成子は <InlineMath math="(\xi, \phi) = (x, \alpha u)" /> である。</p>
                <p>いずれも <InlineMath math="\Phi_0 = \mathrm{id}" /> と <InlineMath math="\Phi_s \circ \Phi_t = \Phi_{s+t}" /> を満たす（回転では加法定理を使う）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                生成子は <InlineMath math="s = 0" /> での情報にすぎませんが、群の性質を使うと、変換群全体が生成子から復元されます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (生成子からの復元)">
                <p><InlineMath math="\{\Phi_s\}" /> を 1 パラメータ変換群、<InlineMath math="V" /> をその無限小生成子とする。各 <InlineMath math="z \in \mathbb{R}^{1+n}" /> に対し、<InlineMath math="\gamma(s) = \Phi_s(z)" /> は初期値問題</p>
                <BlockMath math="\frac{d\gamma}{ds} = V(\gamma(s)), \qquad \gamma(0) = z" />
                <p>の解である。<InlineMath math="V" /> は <InlineMath math="C^1" /> 級なので解は一意であり、<InlineMath math="\Phi_s" /> は <InlineMath math="V" /> から決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma(0) = \Phi_0(z) = z" /> である。群の性質から <InlineMath math="\gamma(s + t) = \Phi_t(\Phi_s(z)) = \Phi_t(\gamma(s))" /> なので、<InlineMath math="t" /> で微分して <InlineMath math="t = 0" /> とおくと</p>
                <BlockMath math="\gamma'(s) = \frac{\partial\Phi_t}{\partial t}\Big|_{t=0}(\gamma(s)) = V(\gamma(s))" />
                <p>である。<InlineMath math="\Phi" /> が <InlineMath math="C^2" /> 級なので <InlineMath math="V" /> は <InlineMath math="C^1" /> 級で、解の一意性定理から解は <InlineMath math="\gamma" /> に限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                生成子が線形なベクトル場のとき、Proposition 6.1-1 の微分方程式は定数係数の線形系になり、行列指数関数で解けます。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (回転の復元)">
                <p>回転の生成子 <InlineMath math="(-u, x)" /> は <InlineMath math="z = (x, u)^{\mathsf{T}}" /> に対して <InlineMath math="V(z) = Az" />、</p>
                <BlockMath math="A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />
                <p>と書ける。<InlineMath math="\gamma' = A\gamma" /> の解は <InlineMath math="\gamma(s) = e^{sA}z" />（3-5 微分方程式II の Theorem 2.1-1）である。<InlineMath math="A^2 = -I" /> なので、指数関数の級数を偶数次と奇数次に分けると</p>
                <BlockMath math="e^{sA} = (\cos s)I + (\sin s)A = \begin{pmatrix} \cos s & -\sin s \\ \sin s & \cos s \end{pmatrix}" />
                <p>となり、回転行列が復元される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">汎関数の不変性</h2>

            <p className="leading-relaxed">
                変換 <InlineMath math="\Phi_s" /> で曲線 <InlineMath math="y = u(x)" />（<InlineMath math="a \le x \le b" />）のグラフを写すと、新しい点集合 <InlineMath math="\{\Phi_s(x, u(x))\}" /> ができます。<InlineMath math="X(x) = X_s(x, u(x))" /> とおくと、<InlineMath math="s = 0" /> で <InlineMath math="X' = 1" /> なので、<InlineMath math="|s|" /> が小さければ <InlineMath math="X' > 0" /> であり、写した点集合は再び関数 <InlineMath math="\tilde{u}" /> のグラフになります。<InlineMath math="U(x) = U_s(x, u(x))" /> とおくと <InlineMath math="\tilde{u}(X(x)) = U(x)" />、<InlineMath math="\tilde{u}'(X(x)) = U'(x)/X'(x)" /> です。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 (汎関数の不変性)">
                <p>汎関数 <InlineMath math="J[u] = \int F(x, u, u')\,dx" /> が 1 パラメータ変換群 <InlineMath math="\{\Phi_s\}" /> で<b>不変（invariant）</b>であるとは、任意の <InlineMath math="C^1" /> 級関数 <InlineMath math="u" />、任意の区間 <InlineMath math="[a, b]" />、十分小さい任意の <InlineMath math="|s|" /> に対して</p>
                <BlockMath math="\int_{X(a)}^{X(b)}F(\tilde{x}, \tilde{u}, \tilde{u}')\,d\tilde{x} = \int_a^bF(x, u, u')\,dx" />
                <p>が成り立つことをいう。<InlineMath math="\tilde{x} = X(x)" /> と置換すると、左辺は</p>
                <BlockMath math="\int_a^bF\Big(X, U, \frac{U'}{X'}\Big)X'\,dx" />
                <p>に等しい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (弧長の不変性)">
                <p>弧長 <InlineMath math="\int\sqrt{1 + u'^2}\,dx" /> は、曲線の長さを表すので、平行移動と回転で不変である。一方、拡大 <InlineMath math="\Phi_s(x, u) = (e^sx, e^su)" /> では <InlineMath math="X' = e^s" />、<InlineMath math="U' = e^su'" /> なので</p>
                <BlockMath math="\int_a^b\sqrt{1 + \Big(\frac{e^su'}{e^s}\Big)^2}\,e^s\,dx = e^s\int_a^b\sqrt{1 + u'^2}\,dx" />
                <p>となり、<InlineMath math="s \ne 0" /> では不変でない。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-4 (<InlineMath math="x" /> を含まない被積分関数)</span>}>
                <p><InlineMath math="F = F(u, u')" /> が <InlineMath math="x" /> を含まないとする。平行移動 <InlineMath math="\Phi_s(x, u) = (x + s, u)" /> では <InlineMath math="X = x + s" />、<InlineMath math="X' = 1" />、<InlineMath math="U = u" /> なので</p>
                <BlockMath math="\int_a^bF\Big(U, \frac{U'}{X'}\Big)X'\,dx = \int_a^bF(u, u')\,dx" />
                <p>であり、<InlineMath math="J" /> は <InlineMath math="x" /> 方向の平行移動で不変である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.1-4 の不変性から得られた保存量が、ベルトラミの公式でした。次節では、一般の不変性から保存量を構成します。
            </p>

            <ContentBox type="remark" title="対称性と保存則の対応の予告">
                <p>力学では独立変数 <InlineMath math="x" /> は時刻です。ラグランジアンが時刻を含まないこと（時間の一様性）からはエネルギーの保存が、空間の平行移動で不変であること（空間の一様性）からは運動量の保存が、回転で不変であること（空間の等方性）からは角運動量の保存が導かれます。これらは §6.3 で、ネーターの定理の例として順に確かめます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「対称性と1パラメータ変換群」を学びました。大切な点を次に整理します。続く §6.2 では「ネーターの定理の証明」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>1 パラメータ変換群は <InlineMath math="\Phi_0 = \mathrm{id}" />、<InlineMath math="\Phi_s \circ \Phi_t = \Phi_{s+t}" /> を満たす変換族である。</li>
                    <li>無限小生成子 <InlineMath math="(\xi, \phi)" /> は <InlineMath math="s = 0" /> での速度ベクトルで、平行移動は <InlineMath math="(1, 0)" />、回転は <InlineMath math="(-u, x)" /> である。</li>
                    <li>変換群は、生成子を右辺とする常微分方程式を解いて復元できる。</li>
                    <li>汎関数の不変性は、変換した曲線に対する積分値が変わらないことである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
