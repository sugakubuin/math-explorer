import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1, Fig4_4_2 } from '../figures/Figures';

export default function PathDeformationPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                コーシーの積分定理の本質は、「正則関数の積分は、積分路を連続的に変形しても変わらない」という点にあります。本節ではこの経路変形原理を証明し、その系として単連結領域でのコーシーの積分定理を得ます。また、閉曲線が点のまわりを何回まわるかを表す回転数を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでは、積分が <InlineMath math="0" /> になる場合を調べてきました。次に、特異点を囲むために <InlineMath math="0" /> にならない積分を、どう扱うかを考えます。複雑な積分路を、計算しやすい円周などに取り替えられれば好都合です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">経路変形原理</h2>

            <p>
                閉曲線のホモトピー（Definition 4.3-2）に加えて、始点と終点を固定した変形も考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (端点を固定したホモトピー)">
                <p><InlineMath math="U" /> を開集合とし、<InlineMath math="\gamma_0, \gamma_1 : [0, 1] \to U" /> を、始点 <InlineMath math="\alpha" /> と終点 <InlineMath math="\beta" /> が共通な曲線とする。連続写像 <InlineMath math="H : [0, 1] \times [0, 1] \to U" /> で</p>
                <BlockMath math="\begin{aligned} H(t, 0) &= \gamma_0(t), \\ H(t, 1) &= \gamma_1(t), \\ H(0, s) &= \alpha, \\ H(1, s) &= \beta \end{aligned}" />
                <p className="mt-2">を満たすものが存在するとき、<InlineMath math="\gamma_0" /> と <InlineMath math="\gamma_1" /> は <InlineMath math="U" /> 内で<b>端点を固定してホモトープ</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (ホモトピーの例)">
                <p><InlineMath math="U = \mathbb{C} \setminus \{0\}" /> で、<InlineMath math="1" /> から <InlineMath math="i" /> への線分 <InlineMath math="\gamma_0" /> と円弧 <InlineMath math="\gamma_1(t) = e^{i\pi t/2}" /> を考える。<InlineMath math="H(t, s) = (1 - s)\gamma_0(t) + s\gamma_1(t)" /> とおくと、<InlineMath math="\gamma_0(t)" />、<InlineMath math="\gamma_1(t)" /> はともに <InlineMath math="0" /> でない閉第1象限の点なので、その凸結合の実部と虚部は負でなく、両方が <InlineMath math="0" /> になることはない。よって <InlineMath math="H" /> は <InlineMath math="U" /> 内の端点を固定したホモトピーである。一方、<InlineMath math="1" /> から <InlineMath math="-1" /> への上半円 <InlineMath math="e^{i\pi t}" /> と下半円 <InlineMath math="e^{-i\pi t}" /> に沿った <InlineMath math="1/z" /> の積分は、それぞれ <InlineMath math="\displaystyle \int_0^1 i\pi\,dt = i\pi" /> と <InlineMath math="-i\pi" /> であり、一致しない。次の Theorem 4.4-1 により、この2つの半円は <InlineMath math="U" /> 内で端点を固定してホモトープでないことがわかる。</p>

            </ContentBox>

            <p>
                次の定理が本節の主定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (経路変形原理)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U" /> 上の正則関数とする。曲線 <InlineMath math="\gamma_0" /> と <InlineMath math="\gamma_1" /> が <InlineMath math="U" /> 内で端点を固定してホモトープであるか、または閉曲線として <InlineMath math="U" /> 内でホモトープならば</p>
                <BlockMath math="\int_{\gamma_0} f(z)\,dz = \int_{\gamma_1} f(z)\,dz" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.1-1 より、<InlineMath math="\gamma_0" />、<InlineMath math="\gamma_1" /> は <InlineMath math="[0, 1]" /> 上でパラメータ表示されているとしてよい。<InlineMath math="H" /> をホモトピーとし、<InlineMath math="Q = [0, 1] \times [0, 1]" /> とする。<InlineMath math="K = H(Q)" /> はコンパクト集合の連続像なのでコンパクトであり、<InlineMath math="U" /> に含まれる。§1.4 で述べたように、すべての <InlineMath math="w \in K" /> について <InlineMath math="D(w, \varepsilon) \subset U" /> となる <InlineMath math="\varepsilon > 0" /> がある。<InlineMath math="H" /> はコンパクト集合 <InlineMath math="Q" /> 上で一様連続（実解析）なので、ある正の整数 <InlineMath math="n" /> について、<InlineMath math="Q" /> の2点の距離が <InlineMath math="\sqrt{2}/n" /> 以下なら像の距離は <InlineMath math="\varepsilon" /> より小さい。</p>
                <p className="mt-2"><InlineMath math="z_{j,k} = H(j/n, k/n)" />（<InlineMath math="0 \le j, k \le n" />）とおき、<InlineMath math="0 \le j, k \le n - 1" /> に対し <InlineMath math="Q_{j,k} = [j/n, (j + 1)/n] \times [k/n, (k + 1)/n]" />、<InlineMath math="D_{j,k} = D(z_{j,k}, \varepsilon)" /> とする。<InlineMath math="D_{j,k} \subset U" /> であり <InlineMath math="H(Q_{j,k}) \subset D_{j,k}" /> である。Corollary 4.3-1 より、<InlineMath math="f" /> は <InlineMath math="D_{j,k}" /> 上で原始関数 <InlineMath math="F_{j,k}" /> をもつ。各 <InlineMath math="k" /> について、<InlineMath math="z_{0,k}, z_{1,k}, \ldots, z_{n,k}" /> を順に結ぶ折れ線を <InlineMath math="P_k" /> とする。</p>
                <p className="mt-2">第1段：<InlineMath math="\displaystyle \int_{\gamma_0} f\,dz = \int_{P_0} f\,dz" /> を示す。各 <InlineMath math="j" /> について、<InlineMath math="\gamma_0" /> の <InlineMath math="[j/n, (j + 1)/n]" /> 上の部分は <InlineMath math="H(Q_{j,0}) \subset D_{j,0}" /> に含まれ、線分 <InlineMath math="[z_{j,0}, z_{j+1,0}]" /> も円板の凸性より <InlineMath math="D_{j,0}" /> に含まれる。両者は <InlineMath math="z_{j,0}" /> から <InlineMath math="z_{j+1,0}" /> への曲線なので、Theorem 4.2-1 より積分はともに <InlineMath math="F_{j,0}(z_{j+1,0}) - F_{j,0}(z_{j,0})" /> に等しい。<InlineMath math="j" /> について和をとればよい。同様に、<InlineMath math="D_{j,n-1}" /> を用いて <InlineMath math="\displaystyle \int_{\gamma_1} f\,dz = \int_{P_n} f\,dz" /> である。</p>
                <p className="mt-2">第2段：<InlineMath math="0 \le k \le n - 1" /> について <InlineMath math="\displaystyle \int_{P_k} f\,dz = \int_{P_{k+1}} f\,dz" /> を示す。<InlineMath math="z_{j,k} \to z_{j+1,k} \to z_{j+1,k+1} \to z_{j,k+1} \to z_{j,k}" /> と線分で結んだ閉曲線を <InlineMath math="\sigma_j" /> とする。4頂点は <InlineMath math="H(Q_{j,k}) \subset D_{j,k}" /> に属し、円板は凸なので <InlineMath math="\sigma_j" /> は <InlineMath math="D_{j,k}" /> に含まれ、Theorem 4.2-1 より <InlineMath math="\displaystyle \oint_{\sigma_j} f\,dz = 0" /> である。<InlineMath math="j = 0, \ldots, n - 1" /> について和をとると、下の辺の積分の和は <InlineMath math="\displaystyle \int_{P_k} f\,dz" />、上の辺の和は <InlineMath math="\displaystyle -\int_{P_{k+1}} f\,dz" /> である。縦の辺 <InlineMath math="[z_{j,k}, z_{j,k+1}]" />（<InlineMath math="1 \le j \le n - 1" />）は <InlineMath math="\sigma_{j-1}" /> と <InlineMath math="\sigma_j" /> で逆向きにたどられて打ち消し合う。残るのは線分 <InlineMath math="[z_{n,k}, z_{n,k+1}]" /> と <InlineMath math="[z_{0,k+1}, z_{0,k}]" /> の積分である。端点を固定したホモトピーでは <InlineMath math="z_{0,k} = z_{0,k+1} = \alpha" />、<InlineMath math="z_{n,k} = z_{n,k+1} = \beta" /> なのでこれらは1点に退化して積分は <InlineMath math="0" /> であり、閉曲線のホモトピーでは <InlineMath math="z_{0,k} = z_{n,k}" /> がすべての <InlineMath math="k" /> で成り立つので2つの線分は互いに逆向きで打ち消し合う。よって <InlineMath math="\displaystyle 0 = \int_{P_k} f\,dz - \int_{P_{k+1}} f\,dz" /> である。</p>
                <p className="mt-2">第1段と第2段を合わせて <InlineMath math="\displaystyle \int_{\gamma_0} f\,dz = \int_{P_0} = \int_{P_1} = \cdots = \int_{P_n} = \int_{\gamma_1} f\,dz" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                閉曲線が定数曲線に変形できる場合を考えると、コーシーの積分定理の一般形が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (単連結領域におけるコーシーの積分定理)">
                <p><InlineMath math="U" /> を単連結領域とし、<InlineMath math="f" /> を <InlineMath math="U" /> 上の正則関数とする。<InlineMath math="U" /> 内の任意の閉曲線 <InlineMath math="\gamma" /> に対して</p>
                <BlockMath math="\oint_\gamma f(z)\,dz = 0" />
                <p className="mt-2">が成り立ち、<InlineMath math="f" /> は <InlineMath math="U" /> 上で原始関数をもつ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単連結性より、<InlineMath math="\gamma" /> はある定数曲線 <InlineMath math="c(t) = w_0" /> と <InlineMath math="U" /> 内で閉曲線としてホモトープである。Theorem 4.4-1 より <InlineMath math="\displaystyle \oint_\gamma f\,dz = \oint_c f\,dz = \int_0^1 f(w_0) \cdot 0\,dt = 0" /> である。原始関数の存在は Theorem 4.2-2 の (3) <InlineMath math="\Rightarrow" /> (1) による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                単連結でない領域では、経路変形原理は「積分路を特異点をまたがずに動かしてよい」という形で使います。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (円環での経路変形)">
                <p>円環 <InlineMath math="A = \{1/2 < |z| < 3\}" /> で、<InlineMath math="H(t, s) = (1 + s)e^{2\pi it}" /> は単位円周と円周 <InlineMath math="|z| = 2" /> を結ぶ閉曲線のホモトピーである（<InlineMath math="|H(t, s)| = 1 + s \in [1, 2]" />）。<InlineMath math="1/z" /> は <InlineMath math="A" /> 上で正則なので、Theorem 4.4-1 と Example 4.1-2 より</p>
                <BlockMath math="\oint_{|z| = 2} \frac{dz}{z} = \oint_{|z| = 1} \frac{dz}{z} = 2\pi i" />
                <p className="mt-2">である。このことから <InlineMath math="\mathbb{C} \setminus \{0\}" /> は単連結でないことがわかる。単連結なら Corollary 4.4-1 により単位円周上の <InlineMath math="1/z" /> の積分は <InlineMath math="0" /> になるはずだからである。</p>

            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>円環 <InlineMath math="A=\{1/2<|z|<3\}" /> での経路変形。単位円周と円周 <InlineMath math="|z|=2" /> は、<InlineMath math="H(t,s)=(1+s)e^{2\pi it}" /> で結ばれる。</>}>
                <Fig4_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">変形の途中で特異点を横切らない限り、積分の値は保たれます。計算の場面では、この自由度を使って最も扱いやすい経路を選びます。次に、経路が特異点を何周しているかを数える量を導入します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">回転数</h2>

            <p>
                <InlineMath math="1/(z - a)" /> の積分は、閉曲線が点 <InlineMath math="a" /> のまわりを何回まわるかを数えます。
            </p>

            <ContentBox type="definition" title="Definition 4.4-2 (回転数)">
                <p><InlineMath math="\gamma" /> を閉曲線とし、<InlineMath math="a \notin \gamma^*" /> とする。</p>
                <BlockMath math="n(\gamma, a) = \frac{1}{2\pi i}\oint_\gamma \frac{dz}{z - a}" />
                <p className="mt-2">を、<InlineMath math="\gamma" /> の <InlineMath math="a" /> のまわりの<b>回転数（winding number）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.4-3 (<InlineMath math="k" /> 回まわる円周)</span>}>
                <p><InlineMath math="k" /> を整数とし、<InlineMath math="\gamma(t) = e^{ikt}" />（<InlineMath math="0 \le t \le 2\pi" />）とする。<InlineMath math="\gamma'(t) = ike^{ikt}" /> なので</p>
                <BlockMath math="n(\gamma, 0) = \frac{1}{2\pi i}\int_0^{2\pi} \frac{ike^{ikt}}{e^{ikt}}\,dt = \frac{1}{2\pi i} \cdot 2\pi ik = k" />
                <p className="mt-2">である。<InlineMath math="k > 0" /> なら単位円周を反時計回りに <InlineMath math="k" /> 周し、<InlineMath math="k < 0" /> なら時計回りに <InlineMath math="|k|" /> 周する。回転数は、向きを込めた周回数を表している。</p>

            </ContentBox>

            <p>
                回転数は、どんな閉曲線についても整数になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (回転数の整数性と局所定数性)">
                <p><InlineMath math="\gamma" /> を閉曲線とする。<InlineMath math="a \notin \gamma^*" /> に対して <InlineMath math="n(\gamma, a)" /> は整数であり、<InlineMath math="a \mapsto n(\gamma, a)" /> は <InlineMath math="\mathbb{C} \setminus \gamma^*" /> 上で局所定数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma" /> は <InlineMath math="[0, 1]" /> 上で定義されているとし、</p>
                <BlockMath math="\begin{aligned} \varphi(t) &= \int_0^t \frac{\gamma'(s)}{\gamma(s) - a}\,ds, \\ \psi(t) &= e^{-\varphi(t)}(\gamma(t) - a) \end{aligned}" />
                <p className="mt-2">とおく。<InlineMath math="\varphi" /> は連続で、滑らかな各部分では <InlineMath math="\varphi' = \gamma'/(\gamma - a)" /> なので、<InlineMath math="\psi' = e^{-\varphi}(-\varphi'(\gamma - a) + \gamma') = 0" /> である。<InlineMath math="\psi" /> は連続で各部分で導関数が <InlineMath math="0" /> なので定数であり、<InlineMath math="\psi(1) = \psi(0)" /> である。<InlineMath math="\gamma(1) = \gamma(0) \neq a" /> より <InlineMath math="e^{-\varphi(1)} = 1" /> となり、Theorem 3.1-2 より <InlineMath math="\varphi(1) = 2k\pi i" />（<InlineMath math="k \in \mathbb{Z}" />）である。<InlineMath math="n(\gamma, a) = \varphi(1)/(2\pi i) = k" /> は整数である。</p>
                <p className="mt-2">局所定数性を示す。<InlineMath math="a \notin \gamma^*" /> とし、<InlineMath math="\displaystyle \delta = \min_{z \in \gamma^*} |z - a| > 0" /> とおく（<InlineMath math="\gamma^*" /> はコンパクトなので最小値が存在する）。<InlineMath math="|b - a| < \delta/2" /> なら、<InlineMath math="z \in \gamma^*" /> について <InlineMath math="|z - b| > \delta/2" /> なので</p>
                <BlockMath math="\left|\frac{1}{z - a} - \frac{1}{z - b}\right| = \frac{|a - b|}{|z - a||z - b|} \le \frac{2|a - b|}{\delta^2}" />
                <p className="mt-2">であり、ML 不等式より <InlineMath math="|n(\gamma, a) - n(\gamma, b)| \le L(\gamma)|a - b|/(\pi\delta^2)" /> である。<InlineMath math="|a - b|" /> が十分小さければ右辺は <InlineMath math="1" /> より小さく、両辺は整数なので <InlineMath math="n(\gamma, b) = n(\gamma, a)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最もよく使うのは、円周の回転数です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (円周の回転数)">
                <p><InlineMath math="C" /> を正の向きの円周 <InlineMath math="|z - c| = r" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="|a - c| < r" /> なら <InlineMath math="n(C, a) = 1" /> である。さらに、<InlineMath math="0 < \rho < r - |a - c|" /> に対し、<InlineMath math="C" /> と円周 <InlineMath math="|z - a| = \rho" /> は、<InlineMath math="\overline{D}(c, r)" /> を含む任意の開集合 <InlineMath math="U" /> から <InlineMath math="a" /> を除いた <InlineMath math="U \setminus \{a\}" /> の中で、閉曲線としてホモトープである。</p>
                <p className="mt-2">(2) <InlineMath math="|a - c| > r" /> なら <InlineMath math="n(C, a) = 0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="H(t, s) = (1 - s)(c + re^{2\pi it}) + s(a + \rho e^{2\pi it})" /> とおき、<InlineMath math="R_s = (1 - s)r + s\rho" /> とする。<InlineMath math="H(t, s) - a = (1 - s)(c - a) + R_s e^{2\pi it}" /> なので</p>
                <BlockMath math="\begin{aligned} |H(t, s) - a| &\ge R_s - (1 - s)|c - a| \\ &= (1 - s)(r - |a - c|) + s\rho > 0 \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="H(t, s) - c = s(a - c) + R_s e^{2\pi it}" /> なので <InlineMath math="|H(t, s) - c| \le s|a - c| + (1 - s)r + s\rho \le r" /> である（<InlineMath math="|a - c| + \rho < r" /> を用いた）。よって <InlineMath math="H" /> は <InlineMath math="\overline{D}(c, r) \setminus \{a\} \subset U \setminus \{a\}" /> の中の閉曲線のホモトピーである。<InlineMath math="1/(z - a)" /> は <InlineMath math="\mathbb{C} \setminus \{a\}" /> 上で正則なので、Theorem 4.4-1 と Example 4.1-2 より <InlineMath math="\displaystyle n(C, a) = \frac{1}{2\pi i}\oint_{|z - a| = \rho} dz/(z - a) = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="|a - c| > r" /> なら、開円板 <InlineMath math="D(c, |a - c|)" /> は <InlineMath math="C" /> を含み、その上で <InlineMath math="1/(z - a)" /> は正則である。Corollary 4.3-1 より積分は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                回転数を使うと、部分分数に分解した関数の積分が簡単に計算できます。
            </p>

            <ContentBox type="example" title="Example 4.4-4 (部分分数と回転数)">
                <p><InlineMath math="1/(z(z - 1)) = 1/(z - 1) - 1/z" /> なので、閉曲線 <InlineMath math="\gamma" /> が <InlineMath math="0" /> と <InlineMath math="1" /> を通らなければ</p>
                <BlockMath math="\oint_\gamma \frac{dz}{z(z - 1)} = 2\pi i\bigl(n(\gamma, 1) - n(\gamma, 0)\bigr)" />
                <p className="mt-2">である。<InlineMath math="\gamma" /> が円周 <InlineMath math="|z| = 2" /> なら Proposition 4.4-2 より <InlineMath math="n(\gamma, 1) = n(\gamma, 0) = 1" /> なので積分は <InlineMath math="0" /> であり、<InlineMath math="\gamma" /> が円周 <InlineMath math="|z| = 1/2" /> なら <InlineMath math="n(\gamma, 1) = 0" />、<InlineMath math="n(\gamma, 0) = 1" /> なので積分は <InlineMath math="-2\pi i" /> である。</p>

            </ContentBox>

            <Figure label="Figure 4.4-2" caption={<>回転数と積分。<InlineMath math="1/(z(z-1))" /> の積分は、円周 <InlineMath math="|z|=2" /> で <InlineMath math="0" />、円周 <InlineMath math="|z|=1/2" /> で <InlineMath math="-2\pi i" /> である。</>}>
                <Fig4_4_2 />
            </Figure>

            <p>
                円周以外の一般の閉曲線については、回転数を直接計算するのは容易ではありません。
            </p>

            <ContentBox type="remark" title="ジョルダン曲線と回転数">
                <p>自己交差しない閉曲線をジョルダン曲線といいます。ジョルダンの曲線定理によれば、ジョルダン曲線は平面を有界な「内部」と非有界な「外部」の2つの領域に分け、反時計回りの向きにとれば回転数は内部の点で <InlineMath math="1" />、外部の点で <InlineMath math="0" /> になります。この定理は直観的には明白に見えますが、一般の曲線について証明するのは難しく、本トピックでは用いません。以後、留数定理などの応用では主に円周を用い、それ以外の曲線（半円と線分をつないだ曲線など）については、そのつど回転数を確かめます。なお、Proposition 4.4-1 より回転数は <InlineMath math="\mathbb{C} \setminus \gamma^*" /> の各連結部分で一定であり、十分遠くの点では <InlineMath math="0" /> です（ML 不等式から絶対値が <InlineMath math="1" /> より小さくなるため）。</p>

            </ContentBox>

            <p className="leading-relaxed">経路変形原理と回転数を組み合わせると、特異点のまわりの積分は、何周したかと特異点ごとの寄与とに分けて考えられます。この考え方は、後の留数定理で完成した形になります。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>経路変形原理：正則関数の積分は、端点を固定した変形や閉曲線としての変形で変わらない。</li>
                    <li>単連結領域上の正則関数は、閉曲線上の積分が <InlineMath math="0" /> であり、原始関数をもつ（コーシーの積分定理）。</li>
                    <li>回転数 <InlineMath math="\displaystyle n(\gamma, a) = \frac{1}{2\pi i}\oint_\gamma dz/(z - a)" /> は整数で、<InlineMath math="a" /> について局所定数である。</li>
                    <li>正の向きの円周の回転数は、内部の点で <InlineMath math="1" />、外部の点で <InlineMath math="0" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
