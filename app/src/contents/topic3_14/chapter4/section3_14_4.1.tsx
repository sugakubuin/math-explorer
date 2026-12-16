import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondFundamentalFormDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第一基本形式は、曲面上での長さや角度を測りますが、曲面が空間の中でどれだけ曲がっているかは、わかりません。平面と円柱は、同じ第一基本形式をもちながら、空間内の形は異なります。この「曲がり具合」を測るのが、第二基本形式です。この節では、単位法ベクトル <InlineMath math="N" /> に沿った 2 階偏微分を使って、第二基本形式を定義し、その幾何学的な意味と変換則を調べます。以下、<InlineMath math="\sigma: U \to S" /> は正則な局所座標で、<InlineMath math="N" /> は単位法ベクトル（向きを 1 つ選んだもの）とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二基本形式の定義と計算</h2>

            <p className="leading-relaxed">
                曲面が接平面から離れていく度合いは、2 階偏微分ベクトルの、法線方向の成分で測られます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (第二基本形式)">
                <p>正則曲面片 <InlineMath math="\sigma(u, v)" /> と単位法ベクトル <InlineMath math="N" /> に対し、</p>
                <BlockMath math="\ell = \langle \sigma_{uu}, N \rangle, \quad m = \langle \sigma_{uv}, N \rangle, \quad n = \langle \sigma_{vv}, N \rangle" />
                <p>とおく。接ベクトル <InlineMath math="w = a\sigma_u + b\sigma_v" /> に対し、</p>
                <BlockMath math="\mathrm{II}_p(w) = \ell a^2 + 2m\,ab + n b^2" />
                <p>を、<b>第二基本形式（second fundamental form）</b>という。対称行列 <InlineMath math="h = \begin{pmatrix} \ell & m \\ m & n \end{pmatrix}" /> を、第二基本形式の行列という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (平面・球面・円柱)">
                <p>平面では <InlineMath math="\sigma_{uu} = \sigma_{uv} = \sigma_{vv} = 0" /> であるから、<InlineMath math="\ell = m = n = 0" /> である。半径 <InlineMath math="r" /> の球面（球面座標、外向きの <InlineMath math="N = \sigma/r" />）では、<InlineMath math="\sigma_{\theta\theta} = -\sigma" />、<InlineMath math="\sigma_{\theta\varphi} \perp N" />、<InlineMath math="\sigma_{\varphi\varphi} = -r\sin\theta\,(\cos\varphi, \sin\varphi, 0)" /> を用いて、</p>
                <BlockMath math="\ell = -r, \quad m = 0, \quad n = -r\sin^2\theta" />
                <p>を得る（<InlineMath math="\mathrm{II} = -\mathrm{I}/r" />）。円柱 <InlineMath math="\sigma(u, v) = (\cos v, \sin v, u)" />（<InlineMath math="N = (-\cos v, -\sin v, 0)" />）では、<InlineMath math="\sigma_{uu} = \sigma_{uv} = 0" />、<InlineMath math="\sigma_{vv} = (-\cos v, -\sin v, 0) = N" /> で、<InlineMath math="(\ell, m, n) = (0, 0, 1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                法ベクトルの微分を使っても、第二基本形式の係数を表せます。この表示は、次の節の形状作用素への橋渡しになります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (法ベクトルの微分による表示)">
                <p>第二基本形式の係数は、次のようにも書ける。</p>
                <BlockMath math="\begin{aligned} \ell &= -\langle \sigma_u, N_u \rangle, \\ m &= -\langle \sigma_u, N_v \rangle = -\langle \sigma_v, N_u \rangle, \\ n &= -\langle \sigma_v, N_v \rangle \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle \sigma_u, N \rangle = 0" /> を <InlineMath math="u" /> と <InlineMath math="v" /> で微分すると、<InlineMath math="\langle \sigma_{uu}, N \rangle + \langle \sigma_u, N_u \rangle = 0" /> と <InlineMath math="\langle \sigma_{uv}, N \rangle + \langle \sigma_u, N_v \rangle = 0" /> を得る。<InlineMath math="\langle \sigma_v, N \rangle = 0" /> を微分すると、同様に <InlineMath math="\langle \sigma_{uv}, N \rangle + \langle \sigma_v, N_u \rangle = 0" /> と <InlineMath math="\langle \sigma_{vv}, N \rangle + \langle \sigma_v, N_v \rangle = 0" /> を得る。これらから、すべての式が従う（<InlineMath math="\sigma_{uv} = \sigma_{vu}" /> による）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-2 (グラフの第二基本形式)">
                <p>グラフ <InlineMath math="\sigma = (u, v, f(u, v))" /> では、<InlineMath math="\sigma_{uu} = (0, 0, f_{uu})" />、<InlineMath math="\sigma_{uv} = (0, 0, f_{uv})" />、<InlineMath math="\sigma_{vv} = (0, 0, f_{vv})" /> で、<InlineMath math="N = (-f_u, -f_v, 1)/W" />（<InlineMath math="W = \sqrt{1 + f_u^2 + f_v^2}" />）であるから、</p>
                <BlockMath math="\ell = \frac{f_{uu}}{W}, \quad m = \frac{f_{uv}}{W}, \quad n = \frac{f_{vv}}{W}" />
                <p>である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">幾何学的な意味と変換則</h2>

            <p className="leading-relaxed">
                第二基本形式は、曲面が接平面からどれだけ離れるかを、2 次の近似で表します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (接平面からの高さ)">
                <p><InlineMath math="p = \sigma(u_0, v_0)" /> とする。接平面からの符号つきの高さ <InlineMath math="\langle \sigma(u_0 + h, v_0 + k) - p, N \rangle" /> は、<InlineMath math="(h, k) \to 0" /> のとき、</p>
                <BlockMath math="\frac{1}{2}\bigl(\ell h^2 + 2m\,hk + nk^2\bigr) + o(h^2 + k^2)" />
                <p>で与えられる。ここで <InlineMath math="\ell, m, n" /> は <InlineMath math="(u_0, v_0)" /> での値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テイラーの定理により、<InlineMath math="\sigma(u_0 + h, v_0 + k) - p = h\sigma_u + k\sigma_v + \tfrac{1}{2}(h^2\sigma_{uu} + 2hk\,\sigma_{uv} + k^2\sigma_{vv}) + o(h^2 + k^2)" /> である。<InlineMath math="N" /> との内積をとると、<InlineMath math="\langle \sigma_u, N \rangle = \langle \sigma_v, N \rangle = 0" /> で、1 次の項が消え、<InlineMath math="\ell, m, n" /> の定義から主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (球面と円柱の曲がり方)">
                <p>球面（外向きの <InlineMath math="N" />）では、<InlineMath math="\mathrm{II} = -\mathrm{I}/r \le 0" /> で、すべての方向で、曲面は接平面の下側（<InlineMath math="N" /> と反対側）にある。円柱では <InlineMath math="\mathrm{II} = b^2 \ge 0" /> で、<InlineMath math="v" /> 方向（円周方向）には、<InlineMath math="N" /> の側に曲がり、<InlineMath math="u" /> 方向（母線方向）には、まったく曲がらない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                局所座標を変えると、第二基本形式の成分も変わります。第一基本形式（Theorem 3.1-1）と異なり、法ベクトルの向きに由来する符号が現れます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (第二基本形式の変換則)">
                <p><InlineMath math="\rho = \sigma \circ \varphi" />、<InlineMath math="J = D\varphi" /> とし、<InlineMath math="\sigma, \rho" /> の第二基本形式の行列を <InlineMath math="h, \tilde h" /> とする（法ベクトルは、それぞれの単位法ベクトル）。このとき、</p>
                <BlockMath math="\tilde h = \mathrm{sgn}(\det J)\;J^{\top}(h \circ \varphi)\,J" />
                <p>が成り立つ。特に、第二基本形式の値 <InlineMath math="\mathrm{II}(w)" /> は、向きを保つ座標変換で不変で、向きを反転する変換で符号が変わる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律を 2 回用いると、<InlineMath math="\rho_{\tilde a\tilde b} = \displaystyle\sum_{i, j}\sigma_{ij}\,\varphi^i_{\tilde a}\varphi^j_{\tilde b} + \sum_i \sigma_i\,\varphi^i_{\tilde a\tilde b}" /> である（<InlineMath math="\tilde a, \tilde b \in \{\tilde u, \tilde v\}" />、<InlineMath math="i, j \in \{u, v\}" />）。<InlineMath math="N_\rho = \mathrm{sgn}(\det J)\,N_\sigma" />（Theorem 2.3-2）と、<InlineMath math="\langle \sigma_i, N \rangle = 0" /> に注意して内積をとると、第 2 項は消えて、</p>
                <BlockMath math="\tilde h_{\tilde a\tilde b} = \mathrm{sgn}(\det J)\sum_{i, j}h_{ij}\,\varphi^i_{\tilde a}\varphi^j_{\tilde b}" />
                <p>を得る。これは、行列で <InlineMath math="\tilde h = \mathrm{sgn}(\det J)\,J^{\top}hJ" /> と書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (パラメータの入れ替え)">
                <p>Example 2.3-3 のように、<InlineMath math="\rho(\tilde u, \tilde v) = \sigma(\tilde v, \tilde u)" /> と入れ替えると、<InlineMath math="\det J = -1" /> で <InlineMath math="N_\rho = -N_\sigma" /> である。<InlineMath math="J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> であるから、<InlineMath math="\tilde h = -\begin{pmatrix} n & m \\ m & \ell \end{pmatrix}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="第二基本形式の外的な性格">
                <p>第二基本形式は、第一基本形式と異なり、曲面が空間にどのように入っているかに依存する、外的な量です。実際、平面と円柱は、局所等長ですが、第二基本形式は異なります（<InlineMath math="0" /> と <InlineMath math="\mathrm{d}v^2" />）。また、法ベクトルの向きを反転すると、第二基本形式の符号が変わります。この外的な情報と、第一基本形式の内的な情報の関係は、第 5 章のガウス方程式とコダッチ方程式で、明らかになります。次の節では、第二基本形式から、座標によらない線形写像（形状作用素）を作ります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「第二基本形式の定義」の内容を、次にまとめます。続く §4.2 では「形状作用素と主曲率」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第二基本形式は <InlineMath math="\mathrm{II}(w) = \ell a^2 + 2mab + nb^2" />（<InlineMath math="\ell = \langle \sigma_{uu}, N \rangle" /> など）で、<InlineMath math="-\langle \sigma_i, N_j \rangle" /> とも書ける（Definition 4.1-1、Proposition 4.1-1）。</li>
                    <li>接平面からの高さは、2 次の近似で第二基本形式の <InlineMath math="1/2" /> 倍になる（Proposition 4.1-2）。</li>
                    <li>変換則 <InlineMath math="\tilde h = \mathrm{sgn}(\det J)\,J^{\top}hJ" /> が成り立つ（Theorem 4.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
