import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParameterChangeAndInvariance() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                同じ曲面でも、局所座標のとり方は 1 通りではありません。球面を、球面座標で表すことも、グラフで表すこともできます。曲面の幾何学的な性質は、座標の選び方によらずに定まるべきです。この節では、2 つの局所座標の間の変換（パラメータ変換）が滑らかであることを示し、接平面や法ベクトルが、座標変換でどう変わるかをヤコビ行列を使って調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">許容パラメータ変換</h2>

            <p className="leading-relaxed">
                同じ曲面上の 2 つの局所座標が重なる部分で、一方のパラメータを、他方のパラメータに写す写像を考えます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (パラメータ変換)">
                <p>正則曲面 <InlineMath math="S" /> の 2 つの局所座標 <InlineMath math="\sigma: U \to S" />、<InlineMath math="\rho: V \to S" /> について、<InlineMath math="\sigma(U) \cap \rho(V) \ne \emptyset" /> とし、<InlineMath math="W = \sigma(U) \cap \rho(V)" /> とおく。写像</p>
                <BlockMath math="\varphi = \sigma^{-1} \circ \rho: \rho^{-1}(W) \to \sigma^{-1}(W)" />
                <p>を、<b>パラメータ変換（座標変換）</b>という。<InlineMath math="\varphi(\tilde u, \tilde v) = (u, v)" /> のとき、<InlineMath math="\rho = \sigma \circ \varphi" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (平面の極座標)">
                <p>平面 <InlineMath math="\sigma(u, v) = (u, v, 0)" /> と、極座標 <InlineMath math="\rho(r, \theta) = (r\cos\theta, r\sin\theta, 0)" />（<InlineMath math="r > 0" />、<InlineMath math="0 < \theta < 2\pi" />）を考える。パラメータ変換は <InlineMath math="\varphi(r, \theta) = (r\cos\theta, r\sin\theta)" /> で、ヤコビ行列式は <InlineMath math="\det D\varphi = r \ne 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                パラメータ変換が滑らかで、逆写像も滑らかであることは、自明ではありません。これは、逆関数定理を使って示されます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (パラメータ変換は微分同相)">
                <p><InlineMath math="\sigma, \rho" /> を、正則曲面 <InlineMath math="S" /> の 2 つの局所座標とする。このとき、パラメータ変換 <InlineMath math="\varphi = \sigma^{-1} \circ \rho" /> は <InlineMath math="C^\infty" /> 級で、その逆写像 <InlineMath math="\rho^{-1} \circ \sigma" /> も <InlineMath math="C^\infty" /> 級である。特に、ヤコビ行列式 <InlineMath math="\det D\varphi" /> は至る所 <InlineMath math="0" /> でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q \in \rho^{-1}(W)" /> を 1 つとり、<InlineMath math="p = \rho(q) = \sigma(u_0, v_0)" /> とする。<InlineMath math="\sigma" /> は正則であるから、ヤコビ行列 <InlineMath math="D\sigma(u_0, v_0)" /> の階数は <InlineMath math="2" /> で、座標を入れ替えて、第 1・第 2 成分からなる <InlineMath math="2 \times 2" /> 小行列が正則であるとしてよい。<InlineMath math="\pi(x, y, z) = (x, y)" /> とおくと、<InlineMath math="\pi \circ \sigma" /> のヤコビ行列は <InlineMath math="(u_0, v_0)" /> で正則である。逆関数定理により、<InlineMath math="(u_0, v_0)" /> の開近傍 <InlineMath math="U_0 \subset U" /> で、<InlineMath math="\pi \circ \sigma: U_0 \to \pi(\sigma(U_0))" /> が、開集合への <InlineMath math="C^\infty" /> 級微分同相となるものが存在する。</p>
                <p className="mt-4"><InlineMath math="\sigma" /> は <InlineMath math="S" /> の開部分集合への同相写像であるから、<InlineMath math="\sigma(U_0)" /> は <InlineMath math="S" /> の開集合である。<InlineMath math="\rho" /> は連続であるから、<InlineMath math="V_0 = \rho^{-1}(\sigma(U_0))" /> は <InlineMath math="q" /> を含む開集合である。<InlineMath math="q' \in V_0" /> に対し、<InlineMath math="\rho(q') = \sigma(u', v')" />（<InlineMath math="(u', v') \in U_0" />）とすると、<InlineMath math="\pi \circ \rho(q') = \pi \circ \sigma(u', v')" /> であるから、</p>
                <BlockMath math="\varphi(q') = (u', v') = (\pi \circ \sigma|_{U_0})^{-1} \circ (\pi \circ \rho)(q')" />
                <p>と書ける。これは <InlineMath math="C^\infty" /> 級写像の合成であるから、<InlineMath math="\varphi" /> は <InlineMath math="q" /> の近傍で <InlineMath math="C^\infty" /> 級である。<InlineMath math="q" /> は任意であるから、<InlineMath math="\varphi" /> は <InlineMath math="C^\infty" /> 級である。<InlineMath math="\sigma" /> と <InlineMath math="\rho" /> の役割を入れ替えると、逆写像 <InlineMath math="\varphi^{-1} = \rho^{-1} \circ \sigma" /> も <InlineMath math="C^\infty" /> 級である。<InlineMath math="\varphi \circ \varphi^{-1} = \mathrm{id}" /> を微分して、<InlineMath math="D\varphi" /> は正則行列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (上半球面の 2 つの座標)">
                <p>単位球面の上半球面を、グラフ <InlineMath math="\sigma(u, v) = (u, v, \sqrt{1 - u^2 - v^2})" /> と、球面座標 <InlineMath math="\rho(\theta, \varphi) = (\sin\theta\cos\varphi, \sin\theta\sin\varphi, \cos\theta)" />（<InlineMath math="0 < \theta < \pi/2" />）で表す。パラメータ変換は <InlineMath math="(u, v) = (\sin\theta\cos\varphi, \sin\theta\sin\varphi)" /> で、ヤコビ行列式は、</p>
                <BlockMath math="\begin{vmatrix} \cos\theta\cos\varphi & -\sin\theta\sin\varphi \\ \cos\theta\sin\varphi & \sin\theta\cos\varphi \end{vmatrix} = \sin\theta\cos\theta" />
                <p>で、<InlineMath math="0 < \theta < \pi/2" /> で正である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                パラメータ変換の前後で、偏微分ベクトルの外積がどう変わるかは、ヤコビ行列式で決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (外積の変換則)">
                <p><InlineMath math="\rho = \sigma \circ \varphi" />、<InlineMath math="\varphi(\tilde u, \tilde v) = (u, v)" /> のとき、</p>
                <BlockMath math="\rho_{\tilde u} \times \rho_{\tilde v} = (\det D\varphi)\,(\sigma_u \times \sigma_v) \circ \varphi" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律により、<InlineMath math="\rho_{\tilde u} = u_{\tilde u}\sigma_u + v_{\tilde u}\sigma_v" />、<InlineMath math="\rho_{\tilde v} = u_{\tilde v}\sigma_u + v_{\tilde v}\sigma_v" /> である。外積の双線形性と <InlineMath math="\sigma_u \times \sigma_u = 0" />、<InlineMath math="\sigma_v \times \sigma_u = -\sigma_u \times \sigma_v" /> から、</p>
                <BlockMath math="\rho_{\tilde u} \times \rho_{\tilde v} = (u_{\tilde u}v_{\tilde v} - v_{\tilde u}u_{\tilde v})\,\sigma_u \times \sigma_v" />
                <p>で、係数は <InlineMath math="\det D\varphi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">座標によらない構造</h2>

            <p className="leading-relaxed">
                Proposition 2.3-1 を使えば、正則性、接平面、法ベクトルが、座標の取り方にどう依存するかを、まとめて述べられます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (構造の不変性)">
                <p><InlineMath math="\rho = \sigma \circ \varphi" /> を、正則曲面の 2 つの局所座標とする。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\sigma" /> が正則であることと、<InlineMath math="\rho" /> が正則であることは同値である。</p>
                <p>(2) 接平面 <InlineMath math="T_pS" /> は、座標のとり方によらない。</p>
                <p>(3) 単位法ベクトルは、<InlineMath math="N_\rho = \mathrm{sgn}(\det D\varphi)\,N_\sigma" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 2.3-1 により、<InlineMath math="\rho_{\tilde u} \times \rho_{\tilde v}" /> と <InlineMath math="\sigma_u \times \sigma_v" /> は、<InlineMath math="\det D\varphi \ne 0" /> 倍の関係にあるから、一方が <InlineMath math="0" /> でないことは、他方が <InlineMath math="0" /> でないことと同値である。</p>
                <p className="mt-4">(2) Definition 2.2-1 は、座標を使わずに、<InlineMath math="S" /> 上の曲線の速度ベクトルとして <InlineMath math="T_pS" /> を定めているから、座標に依存しない。実際、Proposition 2.2-1 により <InlineMath math="T_pS = \mathrm{span}\{\sigma_u, \sigma_v\}" /> かつ <InlineMath math="= \mathrm{span}\{\rho_{\tilde u}, \rho_{\tilde v}\}" /> で、この 2 つが一致することは、連鎖律で <InlineMath math="\rho_{\tilde u}, \rho_{\tilde v}" /> が <InlineMath math="\sigma_u, \sigma_v" /> の 1 次結合で、係数行列 <InlineMath math="D\varphi" /> が正則であることからも従う。</p>
                <p className="mt-4">(3) Proposition 2.3-1 の両辺を、大きさで割ると、<InlineMath math="N_\rho = \dfrac{\det D\varphi}{|\det D\varphi|}\,N_\sigma" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                法ベクトルの符号が変わるかどうかは、ヤコビ行列式の符号で決まります。これを、パラメータ変換の「向き」と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-2 (向きを保つ変換)">
                <p>パラメータ変換 <InlineMath math="\varphi" /> が、<InlineMath math="\det D\varphi > 0" /> を満たすとき、<b>向きを保つ（orientation-preserving）</b>という。<InlineMath math="\det D\varphi < 0" /> のときは、<b>向きを反転する（orientation-reversing）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (パラメータの入れ替え)">
                <p>曲面片 <InlineMath math="\sigma(u, v)" /> に対し、<InlineMath math="\rho(\tilde u, \tilde v) = \sigma(\tilde v, \tilde u)" /> と定めると、<InlineMath math="\varphi(\tilde u, \tilde v) = (\tilde v, \tilde u)" /> で、<InlineMath math="\det D\varphi = -1" /> である。したがって、<InlineMath math="N_\rho = -N_\sigma" /> で、法ベクトルは逆向きになる。一方、Example 2.3-1 の極座標は、<InlineMath math="\det D\varphi = r > 0" /> で向きを保ち、どちらも <InlineMath math="N = (0, 0, 1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="座標によらない量の見分け方">
                <p>この節の結果は、曲面論の全体を貫く原則を与えます。ある量が、局所座標を使って定義されているとき、その量が幾何学的に意味をもつかどうかは、パラメータ変換で、値が変わらないかどうかで判断できます。接平面は変わらず、法ベクトルは符号だけが変わります。後の章で定義する第一基本形式や第二基本形式の成分は、座標を変えると値が変わりますが、それらが表す「接ベクトルの内積」や「曲がり具合」は、座標によらない対象です。ガウス曲率のように、符号つきの量が座標や向きによらないことが、曲面の幾何学的な不変量であることの目印になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「パラメータ変換と構造の不変性」の内容を、次にまとめます。次の第3章では「第一基本形式」を学びます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>同じ曲面の 2 つの局所座標の間のパラメータ変換は、微分同相である（Theorem 2.3-1）。</li>
                    <li><InlineMath math="\rho_{\tilde u} \times \rho_{\tilde v} = (\det D\varphi)\,(\sigma_u \times \sigma_v) \circ \varphi" /> が成り立つ（Proposition 2.3-1）。</li>
                    <li>正則性と接平面は座標によらず、単位法ベクトルは <InlineMath math="\det D\varphi" /> の符号だけ変わる（Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
