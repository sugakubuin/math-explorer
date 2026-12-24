import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigDumbbell } from '../figures/Figures';

export default function EigenvalueComparison() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 固有値 <InlineMath math="\lambda_1" /> は、多様体が「どれだけつながりにくいか」と「どれだけ曲がっているか」の、両方を反映します。2 つの大きな部分が、細い首でつながっているダンベル型の多様体では、熱が首を通って、ゆっくりとしか伝わらないので、<InlineMath math="\lambda_1" /> は小さくなります。逆に、リッチ曲率が正の下界をもつ多様体では、測地線が互いに近づくので、<InlineMath math="\lambda_1" /> は大きくなります。この節では、前者を、チーガー定数による下からの評価（チーガーの不等式）、後者を、リッチ曲率の下界による評価（リヒネロヴィッツの不等式）で定量化します。</p>

            <p className="leading-relaxed">さらに、リヒネロヴィッツの不等式の等号の場合が、球面に限ることを述べ（オバタの定理）、平面領域でのファーバー＝クランの定理を紹介します。いずれも、固有値という解析的な量と、幾何的な量（等周比、曲率）の比較を通して、スペクトルが幾何の情報を運ぶことを示す例です。以下、<InlineMath math="(M, g)" /> は、連結な閉じた <InlineMath math="n" /> 次元リーマン多様体です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チーガーの不等式</h2>

            <p className="leading-relaxed">多様体を、2 つの部分に切る超曲面の面積を、小さい方の体積で割った比の下限を、チーガー定数といいます。これが小さいことは、多様体が、細い首で 2 つの大きな部分に分かれていることを意味します。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (チーガー定数)">
                <p><InlineMath math="M" /> を、滑らかな境界 <InlineMath math="\Sigma" /> をもつ開集合 <InlineMath math="\Omega" /> と、その補集合 <InlineMath math="M \setminus \overline{\Omega}" /> に分ける、閉じた超曲面 <InlineMath math="\Sigma = \partial\Omega" /> をすべて考え、<b>チーガー定数（Cheeger constant）</b>を、次で定める。</p>
                <BlockMath math="h(M) = \inf_{\Omega}\frac{\mathrm{Area}(\partial\Omega)}{\min\{\mathrm{vol}(\Omega),\ \mathrm{vol}(M \setminus \Omega)\}}" />
                <p>ここで、<InlineMath math="\mathrm{Area}" /> は <InlineMath math="(n-1)" /> 次元の面積（<InlineMath math="n = 1" /> では点の個数）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (円周のチーガー定数)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> では、<InlineMath math="\Omega" /> は、開区間（長さ <InlineMath math="\ell" />）の和集合で、境界は点の集まりである。区間 1 つの場合、境界は 2 点で、<InlineMath math="\min\{\mathrm{vol}\} = \min\{\ell, 2\pi - \ell\}" /> なので、比は <InlineMath math="\dfrac{2}{\min\{\ell, 2\pi - \ell\}} \ge \dfrac{2}{\pi}" /> で、<InlineMath math="\ell = \pi" /> のとき等号である。区間が複数のとき、境界の点の個数は増え、体積の比は同じか悪くなる。したがって、<InlineMath math="h(S^1) = \dfrac{2}{\pi}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">比の定義から、等周問題と同じ形をしています。チーガーの不等式は、第 1 固有値を、チーガー定数で下から評価します。証明には、関数の勾配の積分を、等位面の面積の積分に書き換える、余面積公式を使います。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (余面積公式)">
                <p>滑らかな関数 <InlineMath math="F: M \to \mathbb{R}" /> と、連続関数 <InlineMath math="g: M \to \mathbb{R}" /> に対し、次が成り立つ。</p>
                <BlockMath math="\int_Mg|\nabla F|\,\mathrm{vol}_g = \int_{-\infty}^\infty\Bigl(\int_{F^{-1}(t)}g\,d\sigma\Bigr)dt" />
                <p>ここで、右辺の内側の積分は、<InlineMath math="t" /> が <InlineMath math="F" /> の正則値のとき、等位面 <InlineMath math="F^{-1}(t)" /> 上の <InlineMath math="(n-1)" /> 次元面積要素 <InlineMath math="d\sigma" /> による積分で、正則値でない <InlineMath math="t" /> では <InlineMath math="0" /> とみなす（サードの定理により、そのような <InlineMath math="t" /> の集合は測度 <InlineMath math="0" /> である）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{|\nabla F| = 0\}" /> では、左辺の被積分関数が <InlineMath math="0" /> なので、<InlineMath math="U = \{|\nabla F| \ne 0\}" /> で考えればよい。右辺のうち、<InlineMath math="F" /> の臨界値 <InlineMath math="t" /> の等位面は、サードの定理により、<InlineMath math="t" /> の測度 <InlineMath math="0" /> の集合にしか現れない。<InlineMath math="U" /> の各点の近傍で、<InlineMath math="F" /> を第 1 座標とする座標 <InlineMath math="(x_1 = F, x_2, \ldots, x_n)" /> がとれる。この座標で、体積要素は <InlineMath math="\mathrm{vol}_g = \dfrac{1}{|\nabla F|}\,dt\,d\sigma_t" /> と書ける（<InlineMath math="dt = dx_1" /> 方向の法線の幅が <InlineMath math="dt/|\nabla F|" /> で、等位面 <InlineMath math="F = t" /> の面積要素が <InlineMath math="d\sigma_t" /> だから）。したがって、<InlineMath math="\displaystyle\int g|\nabla F|\,\mathrm{vol}_g = \int\Bigl(\int_{F = t}g\,d\sigma_t\Bigr)dt" /> で、1 の分割で貼り合わせればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">余面積公式で、<InlineMath math="g = 1" /> とすると、勾配の <InlineMath math="L^1" /> ノルムが、等位面の面積の積分になります。これを使って、チーガー定数との関係を調べます。</p>

            <ContentBox type="lemma" title={<span>Lemma 2.4-2 (<InlineMath math="L^1" /> 型の不等式)</span>}>
                <p>滑らかな関数 <InlineMath math="f \ge 0" /> が、<InlineMath math="\mathrm{vol}\{f > 0\} \le \tfrac12\mathrm{vol}(M)" /> を満たすとき、次が成り立つ。</p>
                <BlockMath math="\int_M|\nabla f|\,\mathrm{vol}_g \ge h(M)\int_Mf\,\mathrm{vol}_g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>余面積公式（Lemma 2.4-1、<InlineMath math="g = 1" />）により、<InlineMath math="\displaystyle\int_M|\nabla f| = \int_0^\infty\mathrm{Area}(f^{-1}(t))\,dt" /> である。サードの定理により、ほとんどすべての <InlineMath math="t > 0" /> は正則値で、<InlineMath math="\Omega_t = \{f > t\}" /> は滑らかな境界 <InlineMath math="f^{-1}(t)" /> をもつ。<InlineMath math="\mathrm{vol}(\Omega_t) \le \mathrm{vol}\{f > 0\} \le \tfrac12\mathrm{vol}(M)" /> なので、<InlineMath math="\min\{\mathrm{vol}(\Omega_t), \mathrm{vol}(M \setminus \Omega_t)\} = \mathrm{vol}(\Omega_t)" /> で、チーガー定数の定義から、<InlineMath math="\mathrm{Area}(f^{-1}(t)) \ge h(M)\,\mathrm{vol}(\Omega_t)" /> である。したがって、<InlineMath math="\displaystyle\int|\nabla f| \ge h\int_0^\infty\mathrm{vol}(\Omega_t)\,dt = h\int_Mf" /> である（最後の等号は、層ケーキ表現）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、この節の最初の結果です。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (チーガーの不等式)">
                <p>連結な閉リーマン多様体 <InlineMath math="(M, g)" /> について、次が成り立つ。</p>
                <BlockMath math="\lambda_1 \ge \frac{h(M)^2}{4}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> を、<InlineMath math="\lambda_1" /> の固有関数とし、<InlineMath math="m" /> を <InlineMath math="u" /> の中央値（<InlineMath math="\mathrm{vol}\{u > m\} \le \tfrac12\mathrm{vol}(M)" /> かつ <InlineMath math="\mathrm{vol}\{u < m\} \le \tfrac12\mathrm{vol}(M)" /> となる数）、<InlineMath math="v = u - m" /> とおく。<InlineMath math="v_+ = \max(v, 0)" />、<InlineMath math="v_- = \max(-v, 0)" /> は、それぞれ、台の体積が <InlineMath math="\tfrac12\mathrm{vol}(M)" /> 以下である。</p>
                <p><InlineMath math="f = v_\pm" /> に対し、<InlineMath math="f^2" /> に Lemma 2.4-2 を適用する（<InlineMath math="f^2" /> は Lipschitz で、証明は同様に成り立つ）と、次を得る。</p>
                <BlockMath math="\begin{aligned}h\int f^2 &\le \int|\nabla(f^2)| = 2\int f|\nabla f| \\ &\le 2\Bigl(\int f^2\Bigr)^{1/2}\Bigl(\int|\nabla f|^2\Bigr)^{1/2}\end{aligned}" />
                <p>したがって、<InlineMath math="\displaystyle\int|\nabla f|^2 \ge \frac{h^2}{4}\int f^2" /> である。<InlineMath math="v_+" /> と <InlineMath math="v_-" /> について足し合わせると、<InlineMath math="\displaystyle\int|\nabla v|^2 \ge \frac{h^2}{4}\int v^2" /> である。最後に、<InlineMath math="\nabla v = \nabla u" /> で、<InlineMath math="\displaystyle\int u = 0" /> なので、定数 <InlineMath math="c" /> に対し <InlineMath math="\displaystyle\int(u - c)^2 = \int u^2 + c^2\mathrm{vol}(M) \ge \int u^2" /> から、<InlineMath math="\displaystyle\int v^2 \ge \int u^2" /> である。よって、<InlineMath math="\lambda_1 = \dfrac{\int|\nabla u|^2}{\int u^2} \ge \dfrac{\int|\nabla v|^2}{\int v^2} \ge \dfrac{h^2}{4}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ダンベル型の多様体で、第 1 固有値が実際に小さくなることを、試験関数で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-2 (ダンベル型の多様体)">
                <p>半径 <InlineMath math="1" /> の球面 2 枚から、北極の周りの小さな円板（半径 <InlineMath math="\varepsilon" />）を取り除き、長さ <InlineMath math="1" />、半径 <InlineMath math="\varepsilon" /> の円筒でつないだ曲面 <InlineMath math="M_\varepsilon" /> を考える。2 つの球面（それぞれ面積 <InlineMath math="\approx 4\pi" />）の間の円筒の断面で切ると、<InlineMath math="\mathrm{Area}(\partial\Omega) = 2\pi\varepsilon" /> で、<InlineMath math="\mathrm{vol}(\Omega) \approx 4\pi" /> なので、<InlineMath math="h(M_\varepsilon) \le \dfrac{2\pi\varepsilon}{4\pi} = \dfrac{\varepsilon}{2}" /> である。したがって、Theorem 2.4-1 の下界 <InlineMath math="h^2/4" /> は、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="0" /> に近づく（下界の評価としては、<InlineMath math="h^2/4 \le \varepsilon^2/16" />）。</p>
                <p>実際の <InlineMath math="\lambda_1" /> も、小さいことを、試験関数 <InlineMath math="u" /> で示す。<InlineMath math="u = 1" />（球面 1 上）、<InlineMath math="u = -1" />（球面 2 上）で、円筒上では線形に補間する（勾配の大きさ <InlineMath math="2" />）。対称性から <InlineMath math="\displaystyle\int u = 0" /> で、<InlineMath math="\displaystyle\int|\nabla u|^2 = 4 \cdot 2\pi\varepsilon \cdot 1 = 8\pi\varepsilon" />、<InlineMath math="\displaystyle\int u^2 \ge 8\pi - O(\varepsilon)" /> である。したがって、レイリー商は <InlineMath math="R(u) \le \dfrac{8\pi\varepsilon}{8\pi - O(\varepsilon)} \approx \varepsilon" /> で、ミニマックス原理（Theorem 2.2-2）により、<InlineMath math="\lambda_1 \le R(u) \approx \varepsilon" /> である。つまり、首を細くすると、<InlineMath math="\lambda_1" /> はいくらでも小さくなる。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>Example 2.4-2 のダンベル型の曲面。半径 <InlineMath math="1" /> の球面 2 枚（それぞれ面積 <InlineMath math="\approx 4\pi" />）を、長さ <InlineMath math="1" />、半径 <InlineMath math="\varepsilon" /> の円筒でつなぐ。円筒の断面（面積 <InlineMath math="2\pi\varepsilon" />）で切ると、チーガーの比は <InlineMath math="\varepsilon/2" /> 以下で、試験関数 <InlineMath math="u" />（球面上で <InlineMath math="\pm 1" />）のレイリー商は <InlineMath math="\approx \varepsilon" /> である。</>}>
                <FigDumbbell />
            </Figure>

            <p className="leading-relaxed">次に、曲率の条件を使って、固有値を下から評価します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リヒネロヴィッツの不等式とオバタの定理</h2>

            <p className="leading-relaxed">リッチ曲率が正のとき、測地線は、互いに近づくので、熱の拡散が速くなると予想されます。これを、前の章で示したヴァイツェンベック公式（Theorem 1.4-2）を、関数の勾配 <InlineMath math="du" /> に適用して証明します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (リヒネロヴィッツの不等式)">
                <p>連結な閉リーマン多様体 <InlineMath math="(M, g)" /> の次元を <InlineMath math="n \ge 2" /> とし、定数 <InlineMath math="k > 0" /> に対して、リッチ曲率が <InlineMath math="\mathrm{Ric} \ge (n-1)k\,g" /> を満たすとする。このとき、次が成り立つ。</p>
                <BlockMath math="\lambda_1 \ge nk" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> を、<InlineMath math="\lambda_1" /> の固有関数（<InlineMath math="-\Delta u = \lambda_1u" />）とし、<InlineMath math="\omega = du" /> とおく。ホッジ＝ラプラシアンは <InlineMath math="d" /> と可換で（Proposition 1.2-1）、関数に対して <InlineMath math="\Delta_Hu = -\Delta u" /> なので、<InlineMath math="\Delta_H\omega = d\Delta_Hu = -d\Delta u = \lambda_1\,du" /> である。ヴァイツェンベック公式（Theorem 1.4-2）に、<InlineMath math="\omega" /> との内積をとって積分すると、次を得る。</p>
                <BlockMath math="\lambda_1\int_M|du|^2 = \|\nabla du\|^2 + \int_M\mathrm{Ric}(\nabla u, \nabla u)" />
                <p>ここで、<InlineMath math="\nabla du = \mathrm{Hess}\,u" /> は、<InlineMath math="u" /> のヘッセ形式で、<InlineMath math="\|\nabla du\|^2 = \displaystyle\int|\mathrm{Hess}\,u|^2" /> である。トレースについてのコーシー＝シュワルツの不等式 <InlineMath math="|\mathrm{Hess}\,u|^2 \ge \dfrac{(\mathrm{tr}\,\mathrm{Hess}\,u)^2}{n} = \dfrac{(\Delta u)^2}{n}" /> と、<InlineMath math="(\Delta u)^2 = \lambda_1^2u^2" />、<InlineMath math="\displaystyle\int|du|^2 = \lambda_1\int u^2" /> を使うと、次が得られる。</p>
                <BlockMath math="\lambda_1\cdot\lambda_1\int u^2 \ge \frac{\lambda_1^2}{n}\int u^2 + (n-1)k\,\lambda_1\int u^2" />
                <p><InlineMath math="\lambda_1 > 0" /> と <InlineMath math="\displaystyle\int u^2 > 0" /> で割ると、<InlineMath math="\lambda_1\Bigl(1 - \dfrac{1}{n}\Bigr) \ge (n-1)k" />、すなわち <InlineMath math="\lambda_1 \ge nk" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面は、この不等式の等号を達成します。</p>

            <ContentBox type="example" title="Example 2.4-3 (球面での等号)">
                <p>単位球面 <InlineMath math="S^n" /> は、<InlineMath math="\mathrm{Ric} = (n-1)g" /> なので、<InlineMath math="k = 1" /> で、Theorem 2.4-2 の下界は <InlineMath math="n" /> である。一方、Proposition 2.2-2 により、<InlineMath math="S^n" /> の第 1 固有値は <InlineMath math="l = 1" /> の <InlineMath math="1 \cdot (1 + n - 1) = n" /> で、等号が成り立つ。</p>
                <p>実射影平面 <InlineMath math="\mathbb{RP}^2" />（<InlineMath math="S^2" /> の対蹠点を同一視したもの）は、<InlineMath math="\mathrm{Ric} = g" />（<InlineMath math="k = 1" />、<InlineMath math="n = 2" />）で、下界は <InlineMath math="2" /> である。<InlineMath math="\mathbb{RP}^2" /> の固有関数は、<InlineMath math="S^2" /> の固有関数のうち、偶関数（<InlineMath math="u(-x) = u(x)" />）のものなので、<InlineMath math="l" /> が偶数のものだけが残り、<InlineMath math="\lambda_1 = 2 \cdot 3 = 6 > 2" /> で、下界は達成されない。</p>
            </ContentBox>

            <p className="leading-relaxed">等号が成り立つのは、球面に限る、という次の定理が成り立ちます。証明は長いので、骨格だけを述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (オバタの定理)">
                <p>連結な閉リーマン多様体 <InlineMath math="(M, g)" /> の次元を <InlineMath math="n \ge 2" /> とし、<InlineMath math="\mathrm{Ric} \ge (n-1)k\,g" />（<InlineMath math="k > 0" />）を満たすとする。<InlineMath math="\lambda_1 = nk" /> ならば、<InlineMath math="(M, g)" /> は、半径 <InlineMath math="1/\sqrt{k}" /> の球面 <InlineMath math="S^n(1/\sqrt{k})" /> に等長である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="\lambda_1 = nk" /> の固有関数を <InlineMath math="u" /> とする。Theorem 2.4-2 の証明の不等式が等号なので、<InlineMath math="|\mathrm{Hess}\,u|^2 = (\Delta u)^2/n" />（ヘッセ形式が <InlineMath math="g" /> の定数倍）かつ <InlineMath math="\mathrm{Ric}(\nabla u, \nabla u) = (n-1)k|\nabla u|^2" /> である。したがって、<InlineMath math="\mathrm{Hess}\,u = -ku\,g" /> である。この方程式を、単位速度の測地線 <InlineMath math="\gamma" /> に沿って見ると、<InlineMath math="(u \circ \gamma)'' = -k(u \circ \gamma)" /> で、<InlineMath math="u\circ\gamma" /> は <InlineMath math="\cos(\sqrt{k}s)" /> と <InlineMath math="\sin(\sqrt{k}s)" /> の線形結合である。<InlineMath math="u" /> の最大点 <InlineMath math="p" /> から出る測地線上では、<InlineMath math="u" /> は <InlineMath math="u(p)\cos(\sqrt{k}s)" /> で、<InlineMath math="M" /> の <InlineMath math="p" /> からの距離関数が <InlineMath math="u" /> で決まり、<InlineMath math="M = \exp_p(B_{\pi/\sqrt{k}})" />、計量が <InlineMath math="dr^2 + \dfrac{\sin^2(\sqrt{k}r)}{k}g_{S^{n-1}}" /> と書ける。これは、球面の計量である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、等周問題と固有値の関係を述べます。ユークリッド空間の領域で、ディリクレ固有値の最小値は、球のとき最も小さくなります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファーバー＝クランの定理</h2>

            <p className="leading-relaxed">5-2 偏微分方程式 では、領域 <InlineMath math="\Omega \subset \mathbb{R}^n" /> のディリクレ固有値問題を扱いました。体積を固定したとき、最小の固有値を最小にする領域を求める問題は、球が答えです。</p>

            <ContentBox type="theorem" title="Theorem 2.4-4 (ファーバー＝クランの定理)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を、滑らかな境界をもつ有界領域とし、<InlineMath math="\Omega^*" /> を、<InlineMath math="\Omega" /> と同じ体積をもつ球とする。ディリクレ問題の最小固有値 <InlineMath math="\lambda_1^D" /> について、次が成り立つ。</p>
                <BlockMath math="\lambda_1^D(\Omega) \ge \lambda_1^D(\Omega^*)" />
                <p>等号は、<InlineMath math="\Omega" /> が球のときに限って成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="u" /> を、<InlineMath math="\Omega" /> の第 1 固有関数（正）とし、<InlineMath math="u^*" /> を、<InlineMath math="u" /> のシュワルツ対称化（各等位集合 <InlineMath math="\{u > t\}" /> を、同じ体積の同心球 <InlineMath math="\{u^* > t\}" /> に置き換えたもの）とする。<InlineMath math="u^*" /> は <InlineMath math="\Omega^*" /> 上の関数で、<InlineMath math="\Omega^*" /> の境界で <InlineMath math="0" /> である。対称化は、<InlineMath math="L^2" /> ノルムを保ち、勾配のノルムを減らす（ポリア＝セゲーの不等式）: <InlineMath math="\displaystyle\int|\nabla u^*|^2 \le \int|\nabla u|^2" />。この不等式は、余面積公式と、球の等周不等式（同じ体積の領域のうち、球が表面積最小）から導かれる。したがって、<InlineMath math="\lambda_1^D(\Omega^*) \le R(u^*) \le R(u) = \lambda_1^D(\Omega)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正方形と円板で、定理の不等式を数値で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 2.4-4 (正方形と円板の比較)">
                <p>一辺 <InlineMath math="a" /> の正方形 <InlineMath math="\Omega = [0, a]^2" /> の最小ディリクレ固有値は <InlineMath math="\lambda_1^D = 2\pi^2/a^2 = 19.739/a^2" /> である。同じ面積の円板は、半径 <InlineMath math="r = a/\sqrt{\pi}" /> で、最小ディリクレ固有値は <InlineMath math="j_{0,1}^2/r^2" /> である（<InlineMath math="j_{0,1} = 2.4048" /> は、ベッセル関数 <InlineMath math="J_0" /> の最初の零点）。<InlineMath math="j_{0,1}^2 = 5.7832" /> なので、<InlineMath math="\lambda_1^D(\Omega^*) = 5.7832\pi/a^2 = 18.168/a^2" /> で、<InlineMath math="18.168 < 19.739" /> である。したがって、正方形の固有値は、同じ面積の円板より約 <InlineMath math="8.6\%" /> 大きく、Theorem 2.4-4 と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">チーガーの不等式（等周比）、リヒネロヴィッツの不等式（曲率）、ファーバー＝クランの定理（領域の形）はいずれも、固有値を、幾何的な量と比較します。</p>

            <ContentBox type="remark" title="チーガーの不等式の逆向きとスペクトルギャップ">
                <p>チーガーの不等式は、固有値を下から評価しますが、曲率の仮定なしには、<InlineMath math="h" /> による上からの評価はできません。ブサー（1982）は、リッチ曲率が <InlineMath math="\mathrm{Ric} \ge -(n-1)\kappa^2" /> を満たす場合、<InlineMath math="\lambda_1 \le C(\kappa h + h^2)" /> を示しました。したがって、リッチ曲率が下から押さえられていれば、<InlineMath math="h" /> と <InlineMath math="\sqrt{\lambda_1}" /> は同じ大きさになります。</p>
                <p>第 1 固有値は、熱方程式の解が、平衡状態へ近づく速さ（スペクトルギャップ）を決めます。実際、<InlineMath math="u(t) = e^{t\Delta}f" /> の、定数からの差は、<InlineMath math="\|u(t) - \bar{f}\|_{L^2} \le e^{-\lambda_1t}\|f - \bar{f}\|_{L^2}" /> で減衰します。したがって、チーガー定数が大きいほど、つまり、多様体が「つながりやすい」ほど、熱は速く一様になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の結果は、スペクトルを、解析的な量として扱うだけでなく、幾何的な比較定理として使う例です。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チーガー定数 <InlineMath math="h(M)" /> は、<InlineMath math="M" /> を 2 つに分ける超曲面の面積と、小さい方の体積の比の下限で、<InlineMath math="\lambda_1 \ge h^2/4" /> である。証明は、余面積公式とコーシー＝シュワルツの不等式による。</li>
                    <li>リッチ曲率が <InlineMath math="\mathrm{Ric} \ge (n-1)k\,g" /> なら、<InlineMath math="\lambda_1 \ge nk" /> である（リヒネロヴィッツ）。証明は、<InlineMath math="du" /> にヴァイツェンベック公式を適用する。等号は、球面に限る（オバタ）。</li>
                    <li>ユークリッド空間の領域のディリクレ固有値は、同じ体積の球で最小になる（ファーバー＝クラン）。</li>
                    <li>ダンベル型の多様体では、首を細くすると、<InlineMath math="\lambda_1 \to 0" /> となる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
