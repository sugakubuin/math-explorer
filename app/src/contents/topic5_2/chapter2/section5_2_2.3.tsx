import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticRegularity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、弱解 <InlineMath math="u \in H_0^1(\Omega)" /> の存在を示しました。しかし、<InlineMath math="u" /> が 1 階の弱微分しかもたないのでは、方程式が、ほとんど至るところで成り立つとは言えません。この節では、方程式の右辺 <InlineMath math="f" /> と係数が、なめらかなら、弱解も、なめらかになる（正則性）ことを示します。</p>

            <p className="leading-relaxed">証明の道具は、差分商です。弱微分は、定義が積分で与えられているため、直接 2 階の微分を評価できませんが、差分商なら、方程式にテスト関数として代入できます。2 階の評価ができたあと、極限をとって微分に戻します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">差分商</h2>

            <ContentBox type="definition" title="Definition 2.3-1 (差分商)">
                <p><InlineMath math="V \subset\subset \Omega" />（<InlineMath math="V" /> は、<InlineMath math="\Omega" /> にコンパクトに含まれる開集合）、<InlineMath math="h \ne 0" /> を、<InlineMath math="|h| < \operatorname{dist}(V, \partial\Omega)" /> とする。関数 <InlineMath math="u" /> の、<InlineMath math="x_k" /> 方向の<b>差分商</b>を、<InlineMath math="x \in V" /> で、次で定める。</p>
                <BlockMath math="D_k^hu(x) = \frac{u(x + he_k) - u(x)}{h}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (差分商の例)">
                <p><InlineMath math="n = 1" /> とする。<InlineMath math="u(x) = |x|" /> では、<InlineMath math="|x| > |h|" /> で <InlineMath math="D^hu = \pm1" />、<InlineMath math="|x| \le |h|" /> でも <InlineMath math="|D^hu| \le 1" /> なので、<InlineMath math="\|D^hu\|_{L^2(V)}" /> は <InlineMath math="h" /> によらず有界で、<InlineMath math="u' = \operatorname{sgn}x \in L^2" /> である。一方、ヘヴィサイド関数 <InlineMath math="H = \mathbf{1}_{[0, \infty)}" /> では、<InlineMath math="-h < x < 0" />（<InlineMath math="h > 0" />）で <InlineMath math="D^hH = 1/h" /> なので、<InlineMath math="\|D^hH\|_{L^2}^2 = \dfrac{1}{h} \to \infty" /> で、<InlineMath math="H" /> は弱微分をもたない（Example 1.1-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">差分商の有界性と、弱微分の存在が同値であることを示します。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (差分商と弱微分)">
                <p>(1) <InlineMath math="u \in W^{1,p}(\Omega)" />（<InlineMath math="1 \le p < \infty" />）、<InlineMath math="V \subset\subset \Omega" /> ならば、<InlineMath math="\|D_k^hu\|_{L^p(V)} \le \|\partial_ku\|_{L^p(\Omega)}" /> である。</p>
                <p>(2) <InlineMath math="1 < p < \infty" />、<InlineMath math="u \in L^p(V)" /> で、<InlineMath math="\displaystyle \sup_h\|D_k^hu\|_{L^p(V)} \le C" /> ならば、弱微分 <InlineMath math="\partial_ku" /> が存在して、<InlineMath math="\|\partial_ku\|_{L^p(V)} \le C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="u \in C^1" /> では、<InlineMath math="\displaystyle D_k^hu(x) = \displaystyle \int_0^1\partial_ku(x + the_k)\,dt" /> で、イェンセンの不等式により、<InlineMath math="\displaystyle |D_k^hu(x)|^p \le \displaystyle \int_0^1|\partial_ku(x + the_k)|^p\,dt" /> である。<InlineMath math="V" /> で積分して、順序を交換すれば、(1) を得る。一般の <InlineMath math="u" /> は、密度（Theorem 1.3-1）により従う。</p>
                <p>(2) <InlineMath math="L^p(V)" /> は反射的なので、<InlineMath math="h_m \to 0" /> をとると、部分列で <InlineMath math="D_k^{h_m}u \rightharpoonup v" />（<InlineMath math="L^p(V)" /> で弱収束）で、<InlineMath math="\|v\|_p \le C" /> である。<InlineMath math="\varphi \in C_c^\infty(V)" /> に対し、差分商の部分積分 <InlineMath math="\displaystyle \int uD_k^{-h}\varphi = -\int D_k^hu\,\varphi" /> で <InlineMath math="h = h_m \to 0" /> とする。左辺は、<InlineMath math="D_k^{-h_m}\varphi \to \partial_k\varphi" />（一様収束）により <InlineMath math="\displaystyle \int u\,\partial_k\varphi" /> に、右辺は <InlineMath math="-\displaystyle \int v\varphi" /> に収束する。よって、<InlineMath math="v = \partial_ku" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内部での正則性</h2>

            <p className="leading-relaxed">方程式の係数が、<InlineMath math="C^1" /> 級（ここでは <InlineMath math="a_{ij}" /> のみ）なら、弱解は、領域の内部で、<InlineMath math="H^2" /> に属します。</p>

            <ContentBox type="theorem" title={<span>Theorem 2.3-1 (内部での <InlineMath math="H^2" /> 正則性)</span>}>
                <p><InlineMath math="a_{ij} \in C^1(\bar{\Omega})" />、<InlineMath math="b_i, c \in L^\infty(\Omega)" />、<InlineMath math="f \in L^2(\Omega)" /> とし、<InlineMath math="u \in H^1(\Omega)" /> が、すべての <InlineMath math="v \in H_0^1(\Omega)" /> について <InlineMath math="B[u, v] = (f, v)" /> をみたすとする。このとき、<InlineMath math="u \in H_{\mathrm{loc}}^2(\Omega)" /> で、任意の <InlineMath math="V \subset\subset \Omega" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|u\|_{H^2(V)} \le C\bigl(\|f\|_{L^2(\Omega)} + \|u\|_{H^1(\Omega)}\bigr)" />
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。切り落とし関数 <InlineMath math="\zeta" /> と差分商を組み合わせた関数 <InlineMath math="v = -D_k^{-h}(\zeta^2D_k^hu)" /> を、弱形式のテスト関数に代入します。差分商の部分積分と楕円性から、<InlineMath math="D_k^h\nabla u" /> の <InlineMath math="L^2" /> ノルムが、<InlineMath math="h" /> によらずに評価され、Lemma 2.3-1 により、<InlineMath math="\nabla u" /> が弱微分をもつことがわかります。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V \subset\subset W \subset\subset \Omega" /> とし、<InlineMath math="\zeta \in C_c^\infty(W)" /> を、<InlineMath math="V" /> で <InlineMath math="\zeta = 1" />、<InlineMath math="0 \le \zeta \le 1" /> のものとする。<InlineMath math="|h|" /> を十分小さくとり、テスト関数を <InlineMath math="v = -D_k^{-h}(\zeta^2D_k^hu) \in H_0^1(\Omega)" /> とする。差分商の部分積分 <InlineMath math="\displaystyle \int gD_k^{-h}w = -\int D_k^hg\,w" /> を使うと、次を得る。</p>
                <BlockMath math="\begin{aligned}\int\sum a_{ij}\partial_ju\,\partial_iv\,dx &= \int\sum D_k^h(a_{ij}\partial_ju) \\ &\qquad\times\partial_i(\zeta^2D_k^hu)\,dx\end{aligned}" />
                <p>積の差分商の規則 <InlineMath math="D_k^h(a_{ij}\partial_ju) = a_{ij}^hD_k^h\partial_ju + (D_k^ha_{ij})\partial_ju" />（<InlineMath math="a_{ij}^h(x) = a_{ij}(x + he_k)" />）を使い、右辺を 3 項に分ける。主要項は <InlineMath math="\displaystyle \int\zeta^2\sum a_{ij}^hD_k^h\partial_ju\,D_k^h\partial_iu\,dx \ge \theta\int\zeta^2|D_k^h\nabla u|^2dx" /> である（一様楕円性）。残りは、<InlineMath math="\zeta" /> の微分を含む項と、<InlineMath math="D_k^ha_{ij}" />（<InlineMath math="a_{ij} \in C^1" /> により有界）を含む項で、ヤングの不等式 <InlineMath math="|ab| \le \varepsilon a^2 + b^2/(4\varepsilon)" /> により、次で抑えられる。</p>
                <BlockMath math="\varepsilon\int\zeta^2|D_k^h\nabla u|^2dx + C_\varepsilon\int_W\bigl(|\nabla u|^2 + |D_k^hu|^2\bigr)dx" />
                <p>低階の項と右辺は、<InlineMath math="\|v\|_{L^2} \le C(\|\zeta D_k^h\nabla u\|_2 + \|\nabla u\|_{L^2(W)})" />（Lemma 2.3-1 (1) による）を使って、同様に <InlineMath math="\varepsilon\|\zeta D_k^h\nabla u\|_2^2 + C_\varepsilon(\|f\|_2^2 + \|u\|_{H^1}^2)" /> で抑えられる。<InlineMath math="\varepsilon" /> を小さくとって、左辺に吸収すると、次を得る。</p>
                <BlockMath math="\int_V|D_k^h\nabla u|^2dx \le C\bigl(\|f\|_{L^2}^2 + \|u\|_{H^1}^2\bigr)" />
                <p>これが、すべての小さい <InlineMath math="h" /> と <InlineMath math="k" /> で成り立つので、Lemma 2.3-1 (2) により、<InlineMath math="\partial_k\partial_ju \in L^2(V)" /> で、評価が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">高階の正則性は、方程式を微分して、くり返し適用します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (高階の内部正則性)">
                <p><InlineMath math="m \ge 0" /> を整数とし、<InlineMath math="a_{ij}, b_i, c \in C^{m+1}(\bar{\Omega})" />、<InlineMath math="f \in H^m(\Omega)" /> とする。<InlineMath math="u \in H^1(\Omega)" /> が弱解ならば、<InlineMath math="u \in H_{\mathrm{loc}}^{m+2}(\Omega)" /> で、<InlineMath math="V \subset\subset \Omega" /> について、次が成り立つ。</p>
                <BlockMath math="\|u\|_{H^{m+2}(V)} \le C\bigl(\|f\|_{H^m(\Omega)} + \|u\|_{L^2(\Omega)}\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="m = 0" /> は Theorem 2.3-1 である（<InlineMath math="\|u\|_{H^1}" /> は、ガルディングの不等式で、<InlineMath math="\|f\|_2 + \|u\|_2" /> に置き換えられる）。<InlineMath math="m - 1" /> で成り立つとする。弱解の式で、<InlineMath math="v" /> を <InlineMath math="-\partial_kv" />（<InlineMath math="v \in C_c^\infty" />）におきかえて部分積分すると、<InlineMath math="\partial_ku" /> は、<InlineMath math="a_{ij}, b_i, c" /> の微分を含む低階の項を右辺にもつ、同じ形の方程式を、弱い意味でみたす。その右辺は <InlineMath math="H^{m-1}" /> に属するので、帰納法の仮定により <InlineMath math="\partial_ku \in H_{\mathrm{loc}}^{m+1}" /> で、<InlineMath math="u \in H_{\mathrm{loc}}^{m+2}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">係数と右辺がなめらかな場合には、解は、古典的な意味でも、なめらかになります。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (弱解のなめらかさ)">
                <p><InlineMath math="a_{ij}, b_i, c \in C^\infty(\bar{\Omega})" />、<InlineMath math="f \in C^\infty(\bar{\Omega})" /> とする。弱解 <InlineMath math="u \in H^1(\Omega)" /> は、<InlineMath math="C^\infty(\Omega)" /> に（修正により）属し、<InlineMath math="Lu = f" /> を古典的にみたす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.3-2 を、すべての <InlineMath math="m" /> に使うと、<InlineMath math="u \in H_{\mathrm{loc}}^m(\Omega)" />（すべての <InlineMath math="m" />）である。埋め込み定理（Theorem 1.4-4）により、<InlineMath math="m" /> が大きければ、<InlineMath math="H^m_{\mathrm{loc}} \subset C^k" />（任意の <InlineMath math="k" />）なので、<InlineMath math="u \in C^\infty(\Omega)" /> である。弱解の式を部分積分すれば、Proposition 2.1-1 (2) と同様に、<InlineMath math="Lu = f" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例として、<InlineMath math="L = -\Delta" />、<InlineMath math="f = 0" /> の場合を考えます。弱い意味で調和な関数は、実際に古典的な調和関数です。</p>

            <ContentBox type="example" title="Example 2.3-2 (ワイルの補題)">
                <p><InlineMath math="u \in H^1(\Omega)" /> が、すべての <InlineMath math="v \in C_c^\infty(\Omega)" /> について <InlineMath math="\displaystyle \int\nabla u\cdot\nabla v\,dx = 0" /> をみたすならば、Corollary 2.3-1 により、<InlineMath math="u \in C^\infty(\Omega)" /> で <InlineMath math="\Delta u = 0" /> である。つまり、ソボレフ空間の中で定義した弱い意味の調和関数は、古典的な調和関数と一致する。たとえば、1 次元では <InlineMath math="u'' = 0" /> の弱解は、絶対連続な 1 次関数 <InlineMath math="u = ax + b" /> だけである（Proposition 1.1-3）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界までの正則性</h2>

            <p className="leading-relaxed">ワイルの補題は、調和関数の特徴づけが、微分を使う形と、積分で弱く書いた形とで、同じになることを示しています。弱い意味で方程式を満たす関数が、自動的になめらかになるのは、ラプラシアンが楕円型であることの表れです。</p>

            <p className="leading-relaxed">領域の境界がなめらかなら、<InlineMath math="H^2" /> 正則性は、境界まで成り立ちます。</p>

            <ContentBox type="theorem" title={<span>Theorem 2.3-3 (境界までの <InlineMath math="H^2" /> 正則性)</span>}>
                <p><InlineMath math="\partial\Omega" /> は <InlineMath math="C^2" /> 級、<InlineMath math="a_{ij} \in C^1(\bar{\Omega})" />、<InlineMath math="b_i, c \in L^\infty" />、<InlineMath math="f \in L^2(\Omega)" /> とする。<InlineMath math="u \in H_0^1(\Omega)" /> が弱解ならば、<InlineMath math="u \in H^2(\Omega)" /> で、次が成り立つ。</p>
                <BlockMath math="\|u\|_{H^2(\Omega)} \le C\bigl(\|f\|_{L^2(\Omega)} + \|u\|_{L^2(\Omega)}\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) 境界上の点の近傍で、座標変換により、境界を超平面 <InlineMath math="\{x_n = 0\}" /> に平らにする（<InlineMath math="C^2" /> 級の変換で、方程式は、同じ形の楕円型方程式に移る）。境界に接する方向 <InlineMath math="k < n" /> には、Theorem 2.3-1 と同じ差分商の議論が使え（<InlineMath math="\zeta^2D_k^hu" /> は、<InlineMath math="x_n = 0" /> で <InlineMath math="0" /> なので、<InlineMath math="H_0^1" /> に属する）、<InlineMath math="\partial_k\partial_ju \in L^2" />（<InlineMath math="k < n" /> または <InlineMath math="j < n" />）を得る。残りの <InlineMath math="\partial_n^2u" /> は、方程式 <InlineMath math="-a_{nn}\partial_n^2u = f + \dots" />（<InlineMath math="a_{nn} \ge \theta" /> により割れる）から、既に評価された項で表され、<InlineMath math="L^2" /> に属する。座標変換を元に戻し、1 の分解で貼り合わせる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例は、境界のなめらかさの仮定が必要であることを示します。</p>

            <ContentBox type="example" title="Example 2.3-3 (L 字領域での正則性の破れ)">
                <p>極座標 <InlineMath math="(r, \theta)" /> で、<InlineMath math="\Omega = \{0 < r < 1,\ 0 < \theta < 3\pi/2\}" />（L 字型の領域。原点で内角が <InlineMath math="3\pi/2" /> の凹の角）とし、<InlineMath math="u = r^{2/3}\sin\dfrac{2\theta}{3}" /> とおく。<InlineMath math="u" /> は調和（<InlineMath math="r^\alpha\sin\alpha\theta" /> の形）で、<InlineMath math="\theta = 0" /> と <InlineMath math="\theta = 3\pi/2" /> の 2 辺で <InlineMath math="\sin\dfrac{2}{3}\cdot\dfrac{3\pi}{2} = \sin\pi = 0" /> となり、<InlineMath math="u = 0" /> である。</p>
                <p><InlineMath math="|\nabla u|^2 = \dfrac{4}{9}r^{-2/3}" /> なので、<InlineMath math="\displaystyle \int|\nabla u|^2\,dx = \dfrac{4}{9}\cdot\dfrac{3\pi}{2}\int_0^1r^{-2/3}\,r\,dr < \infty" /> で、<InlineMath math="u \in H^1" /> である。一方、2 階の微分は <InlineMath math="|D^2u| \sim r^{-4/3}" /> で、<InlineMath math="\displaystyle \int|D^2u|^2\,dx \sim \int_0^1r^{-8/3}\,r\,dr = \infty" /> なので、<InlineMath math="u \notin H^2" /> である。</p>
                <p><InlineMath math="\zeta" /> を原点の近傍で <InlineMath math="1" />、円弧 <InlineMath math="r = 1" /> の近くで <InlineMath math="0" /> となる動径関数として、<InlineMath math="w = \zeta u \in H_0^1(\Omega)" /> とすると、<InlineMath math="-\Delta w = f" /> の右辺 <InlineMath math="f = -2\nabla\zeta\cdot\nabla u - u\Delta\zeta" /> はなめらか（原点の近傍で <InlineMath math="0" />）だが、<InlineMath math="w \notin H^2" /> である。凹の角では、Theorem 2.3-3 が成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、正則性理論の意味と、非線形方程式での難しさを述べます。</p>

            <ContentBox type="remark" title="正則性理論の意味">
                <p>正則性理論は、「弱い意味の解が、実は古典解であること」を保証して、弱定式化の妥当性を裏づけます。方程式が非線形になると、弱解が正則であるか自体が難しい問題になり（ヒルベルトの第 19 問題）、デ・ジョルジ＝ナッシュ＝モーザーの理論が、<InlineMath math="L^\infty" /> の係数の方程式の弱解のヘルダー連続性を示しました。</p>
                <p>Example 2.3-3 のように、領域の角では、解は、ソボレフ空間の次数が下がります。このような特異性を解析する理論（コンドラチェフの理論）が、有限要素法で、メッシュを角の近くで細かくする理由を与えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、弱解の正則性を、差分商の方法で示しました。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>差分商が有界であることと、弱微分が存在することは同値である（Lemma 2.3-1）。</li>
                    <li><InlineMath math="a_{ij} \in C^1" /> のとき、弱解は内部で <InlineMath math="H^2" /> に属し（Theorem 2.3-1）、係数と右辺が高階になめらかなら、高階の正則性が従う（Theorem 2.3-2）。係数と右辺が <InlineMath math="C^\infty" /> なら、弱解は <InlineMath math="C^\infty" /> である（Corollary 2.3-1）。</li>
                    <li>境界が <InlineMath math="C^2" /> 級なら、<InlineMath math="H^2" /> 正則性は境界まで成り立つが（Theorem 2.3-3）、凹の角をもつ領域では破れる（Example 2.3-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
