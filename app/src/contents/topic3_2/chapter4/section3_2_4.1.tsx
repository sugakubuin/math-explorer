import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function ComplexIntegralDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章では、複素関数を曲線に沿って積分する方法を学び、複素解析の中心定理であるコーシーの積分定理に到達します。本節では、積分路となる曲線と複素積分を定義し、以後の評価で欠かせない ML 不等式などの基本的性質を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実関数の積分は区間の上で考えましたが、複素平面では2点を結ぶ道が無数にあります。そのため、複素関数の積分は、どの道に沿って積分するかを指定して定義します。道の選び方が値にどう影響するかが、本章全体の主題です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線と複素積分</h2>

            <p>
                積分路としては、有限個の滑らかな部分をつないだ曲線を用います。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (曲線)">
                <p>連続写像 <InlineMath math="\gamma : [a, b] \to \mathbb{C}" /> が<b>滑らかな曲線（smooth curve）</b>であるとは、<InlineMath math="\gamma" /> が <InlineMath math="C^1" /> 級である（端点では片側微分を考える）ことをいう。分点 <InlineMath math="a = t_0 < t_1 < \cdots < t_m = b" /> があって各 <InlineMath math="[t_{k-1}, t_k]" /> 上で <InlineMath math="\gamma" /> が滑らかなとき、<InlineMath math="\gamma" /> を<b>区分的に滑らかな曲線（piecewise smooth curve）</b>という。本トピックでは、区分的に滑らかな曲線を単に<b>曲線</b>と呼ぶ。<InlineMath math="\gamma(a)" /> を<b>始点</b>、<InlineMath math="\gamma(b)" /> を<b>終点</b>といい、<InlineMath math="\gamma(a) = \gamma(b)" /> のとき<b>閉曲線（closed curve）</b>という。<InlineMath math="\gamma" /> の像を <InlineMath math="\gamma^*" /> で表す。<InlineMath math="-\gamma(t) = \gamma(a + b - t)" /> で定まる曲線を<b>逆向きの曲線</b> <InlineMath math="-\gamma" /> といい、<InlineMath math="\gamma_1" /> の終点が <InlineMath math="\gamma_2" /> の始点に等しいとき、<InlineMath math="\gamma_1" /> に続けて <InlineMath math="\gamma_2" /> をたどる曲線を<b>つなぎ合わせ</b> <InlineMath math="\gamma_1 + \gamma_2" /> という。<InlineMath math="\displaystyle L(\gamma) = \int_a^b |\gamma'(t)|\,dt" /> を <InlineMath math="\gamma" /> の<b>長さ（length）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (円周と線分)">
                <p><InlineMath math="\gamma(t) = a + re^{it}" />（<InlineMath math="0 \le t \le 2\pi" />）は中心 <InlineMath math="a" />、半径 <InlineMath math="r" /> の円周を反時計回り（<b>正の向き</b>）に1周する閉曲線である。<InlineMath math="\gamma'(t) = ire^{it}" />、<InlineMath math="|\gamma'(t)| = r" /> なので <InlineMath math="L(\gamma) = 2\pi r" /> である。以後、<InlineMath math="|z - a| = r" /> と書いた積分路はこの曲線を表す。また <InlineMath math="z_1" /> から <InlineMath math="z_2" /> への線分は <InlineMath math="\gamma(t) = (1 - t)z_1 + tz_2" />（<InlineMath math="0 \le t \le 1" />）と表され、これも <InlineMath math="[z_1, z_2]" /> と書く。長さは <InlineMath math="|z_2 - z_1|" /> である。</p>

            </ContentBox>

            <p>
                曲線に沿った積分は、パラメータ表示を通して実変数の積分に帰着させて定義します。複素数値関数 <InlineMath math="g(t) = g_1(t) + ig_2(t)" /> の積分は <InlineMath math="\int g\,dt = \int g_1\,dt + i\int g_2\,dt" /> と定めます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (複素積分)">
                <p><InlineMath math="\gamma : [a, b] \to \mathbb{C}" /> を滑らかな曲線とし、<InlineMath math="f" /> を <InlineMath math="\gamma^*" /> 上の連続関数とする。</p>
                <BlockMath math="\int_\gamma f(z)\,dz = \int_a^b f(\gamma(t))\gamma'(t)\,dt" />
                <p className="mt-2">を <InlineMath math="f" /> の <InlineMath math="\gamma" /> に沿った<b>複素積分（complex line integral）</b>という。区分的に滑らかな曲線については、滑らかな各部分の積分の和と定める。<InlineMath math="\gamma" /> が閉曲線のときは <InlineMath math="\displaystyle \oint_\gamma f(z)\,dz" /> とも書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (基本の積分)">
                <p><InlineMath math="n" /> を整数とし、<InlineMath math="\gamma(t) = a + re^{it}" />（<InlineMath math="0 \le t \le 2\pi" />）とすると</p>
                <BlockMath math="\begin{aligned} \oint_{|z - a| = r} (z - a)^n\,dz &= \int_0^{2\pi} r^n e^{int} \cdot ire^{it}\,dt \\ &= ir^{n+1}\int_0^{2\pi} e^{i(n+1)t}\,dt \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="n = -1" /> なら被積分関数は <InlineMath math="1" /> なので値は <InlineMath math="2\pi i" /> である。<InlineMath math="n \neq -1" /> なら <InlineMath math="m = n + 1 \neq 0" /> について <InlineMath math="\displaystyle \int_0^{2\pi} e^{imt}\,dt = \int_0^{2\pi} \cos mt\,dt + i\int_0^{2\pi} \sin mt\,dt = 0" /> なので値は <InlineMath math="0" /> である。この結果は、半径 <InlineMath math="r" /> によらないことに注意する。本トピックの多くの計算は、最終的にこの積分に帰着する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (経路による積分値の違い)">
                <p><InlineMath math="f(z) = \overline{z}" /> を <InlineMath math="0" /> から <InlineMath math="1 + i" /> まで積分する。線分 <InlineMath math="\gamma(t) = (1 + i)t" />（<InlineMath math="0 \le t \le 1" />）に沿っては</p>
                <BlockMath math="\begin{aligned} \int_\gamma \overline{z}\,dz &= \int_0^1 (1 - i)t \cdot (1 + i)\,dt \\ &= \int_0^1 2t\,dt = 1 \end{aligned}" />
                <p className="mt-2">である。折れ線 <InlineMath math="0 \to 1 \to 1 + i" /> に沿っては、前半が <InlineMath math="\displaystyle \int_0^1 t\,dt = 1/2" />、後半が <InlineMath math="\gamma(t) = 1 + it" /> として <InlineMath math="\displaystyle \int_0^1 (1 - it)i\,dt = i + 1/2" /> なので、合計は <InlineMath math="1 + i" /> である。このように、複素積分の値は一般に始点と終点だけでは決まらない。</p>

            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>経路による積分値の違い。<InlineMath math="\overline{z}" /> を <InlineMath math="0" /> から <InlineMath math="1+i" /> まで、線分に沿って積分すると <InlineMath math="1" />、折れ線 <InlineMath math="0\to1\to1+i" /> に沿って積分すると <InlineMath math="1+i" /> になる。</>}>
                <Fig4_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">例が示すように、始点と終点が同じでも、経路が違えば値が異なることがあります。経路によらなくなる条件は次節以降で調べます。まず、どんな場合にも使える性質をまとめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的性質</h2>

            <p>
                複素積分は、実の積分と同様の基本的性質をもちます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (複素積分の基本性質)">
                <p><InlineMath math="\gamma" /> を曲線とし、<InlineMath math="f" />、<InlineMath math="g" /> を <InlineMath math="\gamma^*" /> 上の連続関数とする。</p>
                <p className="mt-2">(1) <InlineMath math="\varphi : [c, d] \to [a, b]" /> が <InlineMath math="C^1" /> 級の全単射で <InlineMath math="\varphi' > 0" /> ならば、<InlineMath math="\displaystyle \int_{\gamma \circ \varphi} f\,dz = \int_\gamma f\,dz" />（パラメータの取り替えで不変）。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha, \beta \in \mathbb{C}" /> に対し <InlineMath math="\displaystyle \int_\gamma (\alpha f + \beta g)\,dz = \alpha\int_\gamma f\,dz + \beta\int_\gamma g\,dz" />。</p>
                <p className="mt-2">(3) <InlineMath math="\displaystyle \int_{-\gamma} f\,dz = -\int_\gamma f\,dz" />。</p>
                <p className="mt-2">(4) <InlineMath math="\displaystyle \int_{\gamma_1 + \gamma_2} f\,dz = \int_{\gamma_1} f\,dz + \int_{\gamma_2} f\,dz" />。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>滑らかな曲線について示せば十分である。(1) は実部と虚部それぞれに置換積分 <InlineMath math="t = \varphi(s)" /> を用いて</p>
                <BlockMath math="\begin{aligned} &\int_c^d f(\gamma(\varphi(s)))\gamma'(\varphi(s))\varphi'(s)\,ds \\ &\quad = \int_a^b f(\gamma(t))\gamma'(t)\,dt \end{aligned}" />
                <p className="mt-2">とすればよい。(2) は実の積分の線形性による。(3) は <InlineMath math="\varphi(s) = a + b - s" /> による置換で、向きが反転して符号が変わることによる。(4) は定義から直ちに従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (1) により、積分は曲線の向きをつけた像だけで決まり、パラメータの選び方によりません。たとえば閉曲線は常に <InlineMath math="[0, 1]" /> 上でパラメータ表示されていると考えてかまいません。次の評価式は、本トピックを通じて最もよく使う道具です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (ML 不等式)">
                <p><InlineMath math="f" /> が曲線 <InlineMath math="\gamma" /> 上で連続なら</p>
                <BlockMath math="\left|\int_\gamma f(z)\,dz\right| \le \max_{z \in \gamma^*} |f(z)| \cdot L(\gamma)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、区間 <InlineMath math="[a, b]" /> 上の連続な複素数値関数 <InlineMath math="g" /> について <InlineMath math="\displaystyle |\int_a^b g\,dt| \le \int_a^b |g|\,dt" /> を示す。<InlineMath math="\displaystyle I = \int_a^b g\,dt \neq 0" /> として <InlineMath math="I = |I|e^{i\alpha}" /> と書くと</p>
                <BlockMath math="\begin{aligned} |I| &= e^{-i\alpha}I = \int_a^b e^{-i\alpha}g(t)\,dt \\ &= \int_a^b \mathrm{Re}\bigl(e^{-i\alpha}g(t)\bigr)\,dt \\ &\le \int_a^b |g(t)|\,dt \end{aligned}" />
                <p className="mt-2">である。ここで2つ目の等号は、左辺が実数なので右辺の虚部の積分が <InlineMath math="0" /> であることによる。これを <InlineMath math="g(t) = f(\gamma(t))\gamma'(t)" /> に適用すると</p>
                <BlockMath math="\begin{aligned} \left|\int_\gamma f\,dz\right| &\le \int_a^b |f(\gamma(t))||\gamma'(t)|\,dt \\ &\le \max_{\gamma^*} |f| \int_a^b |\gamma'(t)|\,dt \\ &= \max_{\gamma^*} |f| \cdot L(\gamma) \end{aligned}" />
                <p className="mt-2">を得る。<InlineMath math="\gamma^*" /> はコンパクトなので、Theorem 1.4-1 より最大値は存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ML 不等式を使うには、曲線上で <InlineMath math="|f|" /> を上から評価します。Proposition 1.2-1 (5) がよく使われます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (積分の評価)">
                <p><InlineMath math="\gamma" /> を円周 <InlineMath math="|z| = 2" /> の上半分（<InlineMath math="2" /> から <InlineMath math="-2" /> へ）とする。<InlineMath math="|z| = 2" /> なら <InlineMath math="|z^2 + 1| \ge |z|^2 - 1 = 3" /> なので <InlineMath math="|1/(z^2 + 1)| \le 1/3" /> であり、<InlineMath math="L(\gamma) = 2\pi" /> なので</p>
                <BlockMath math="\left|\int_\gamma \frac{dz}{z^2 + 1}\right| \le \frac{2\pi}{3}" />
                <p className="mt-2">である。半径を <InlineMath math="R" /> にすると同じ議論で評価は <InlineMath math="\pi R/(R^2 - 1)" /> となり、<InlineMath math="R \to \infty" /> で <InlineMath math="0" /> に近づく。この事実は §7.3 で実軸上の積分を計算するときの鍵になる。</p>

            </ContentBox>

            <p>
                ML 不等式から、一様収束と積分の交換が直ちに得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-3 (一様収束と項別積分)">
                <p><InlineMath math="f_n" /> を曲線 <InlineMath math="\gamma" /> 上の連続関数の列とする。<InlineMath math="\gamma^*" /> 上で <InlineMath math="f_n" /> が <InlineMath math="f" /> に一様収束すれば、<InlineMath math="\displaystyle \int_\gamma f_n\,dz \to \int_\gamma f\,dz" /> である。とくに、<InlineMath math="\gamma^*" /> 上で一様収束する連続関数の級数 <InlineMath math="\sum f_n" /> は項別に積分でき、<InlineMath math="\displaystyle \int_\gamma \sum f_n\,dz = \sum \int_\gamma f_n\,dz" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-1 より <InlineMath math="f" /> は連続である。ML 不等式より</p>
                <BlockMath math="\begin{aligned} \left|\int_\gamma f_n\,dz - \int_\gamma f\,dz\right| &\le \sup_{\gamma^*}|f_n - f| \cdot L(\gamma) \\ &\to 0 \end{aligned}" />
                <p className="mt-2">である。級数については、部分和の列にこれを適用し、有限和の積分が積分の和であること（Proposition 4.1-1 (2)）を用いればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                複素積分は、実の線積分の言葉で書き直すこともできます。
            </p>

            <ContentBox type="remark" title="実の線積分との関係">
                <p><InlineMath math="f = u + iv" />、<InlineMath math="\gamma(t) = x(t) + iy(t)" /> とすると <InlineMath math="f(\gamma)\gamma' = (u + iv)(x' + iy') = (ux' - vy') + i(vx' + uy')" /> なので</p>
                <BlockMath math="\begin{aligned} \int_\gamma f\,dz &= \int_\gamma (u\,dx - v\,dy) \\ &\quad + i\int_\gamma (v\,dx + u\,dy) \end{aligned}" />
                <p className="mt-2">となります。右辺はベクトル解析に現れる、ベクトル場 <InlineMath math="(u, -v)" /> と <InlineMath math="(v, u)" /> の線積分です。この見方をすると、§4.3 のコーシーの積分定理はグリーンの定理と C-R 方程式から理解できます。ただし本トピックでは、<InlineMath math="f'" /> の連続性を仮定しないより強い形で証明します。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲線は区分的に滑らかな写像 <InlineMath math="\gamma : [a, b] \to \mathbb{C}" /> であり、複素積分は <InlineMath math="\displaystyle \int_\gamma f\,dz = \int_a^b f(\gamma(t))\gamma'(t)\,dt" /> で定義される。</li>
                    <li><InlineMath math="\displaystyle \oint_{|z - a| = r} (z - a)^n\,dz" /> は <InlineMath math="n = -1" /> のとき <InlineMath math="2\pi i" />、それ以外の整数 <InlineMath math="n" /> では <InlineMath math="0" /> である。</li>
                    <li>積分はパラメータの取り替えで不変で、向きの反転で符号が変わり、ML 不等式 <InlineMath math="\displaystyle |\int_\gamma f\,dz| \le \max|f| \cdot L(\gamma)" /> が成り立つ。</li>
                    <li>一様収束する関数列・級数は、項別に積分できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
