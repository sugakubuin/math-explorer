import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP11 } from '../figures/Figures';

export default function WeakDerivative() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">偏微分方程式の解は、古典的な意味では微分できないことがよくあります。たとえば、<InlineMath math="u(x) = |x|" /> は原点で微分できませんが、弦の形や、最適化問題の最小元として自然に現れます。微分方程式II では、積分で定式化した弱解を調べましたが、この章では、そのための関数空間を、<InlineMath math="\mathbb{R}^n" /> の開集合の上で、本格的に整備します。</p>

            <p className="leading-relaxed">この節では、部分積分の公式を使って、微分できない関数にも微分を定義します。<InlineMath math="\Omega \subset \mathbb{R}^n" /> を開集合とし、<InlineMath math="C_c^\infty(\Omega)" /> を、<InlineMath math="\Omega" /> の中にコンパクトな台をもつ <InlineMath math="C^\infty" /> 関数（テスト関数）の全体とします。<InlineMath math="L^1_{\mathrm{loc}}(\Omega)" /> は、<InlineMath math="\Omega" /> の任意のコンパクト集合上で可積分な関数の全体で、多重指数 <InlineMath math="\alpha = (\alpha_1, \dots, \alpha_n)" /> に対し、<InlineMath math="\partial^\alpha = \partial_1^{\alpha_1}\cdots\partial_n^{\alpha_n}" />、<InlineMath math="|\alpha| = \alpha_1 + \dots + \alpha_n" /> と書きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分積分の公式から弱微分へ</h2>

            <p className="leading-relaxed"><InlineMath math="u \in C^1(\Omega)" /> とテスト関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="\varphi" /> の台がコンパクトなので、部分積分で境界項が現れず、次が成り立ちます。</p>

            <BlockMath math="\int_\Omega u\,\partial_i\varphi\, dx = -\int_\Omega\partial_iu\,\varphi\, dx" />

            <p className="leading-relaxed">この式の右辺は、<InlineMath math="u" /> が微分できなくても、<InlineMath math="\partial_iu" /> の代わりになる関数 <InlineMath math="v" /> があれば意味をもちます。これを微分の定義に採用します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (弱微分)">
                <p><InlineMath math="u \in L^1_{\mathrm{loc}}(\Omega)" /> とし、<InlineMath math="\alpha" /> を多重指数とする。<InlineMath math="v \in L^1_{\mathrm{loc}}(\Omega)" /> が <InlineMath math="u" /> の <b><InlineMath math="\alpha" /> 階の弱微分</b>（weak derivative）であるとは、すべてのテスト関数 <InlineMath math="\varphi \in C_c^\infty(\Omega)" /> に対して、次が成り立つことをいう。</p>
                <BlockMath math="\int_\Omega u\,\partial^\alpha\varphi\, dx = (-1)^{|\alpha|}\int_\Omega v\,\varphi\, dx" />
                <p>このとき、<InlineMath math="v = D^\alpha u" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-1 (<InlineMath math="|x|" /> の弱微分)</span>}>
                <p><InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="u(x) = |x|" /> とする。テスト関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="x = 0" /> で積分区間を分けて部分積分すると、<InlineMath math="\varphi(\pm1) = 0" /> により、次を得る。</p>
                <BlockMath math="\begin{aligned}\int_{-1}^1|x|\varphi'\, dx &= \Bigl[-x\varphi\Bigr]_{-1}^0 + \int_{-1}^0\varphi\, dx \\ &\quad + \Bigl[x\varphi\Bigr]_0^1 - \int_0^1\varphi\, dx \\ &= -\int_{-1}^1\operatorname{sgn}(x)\,\varphi\, dx\end{aligned}" />
                <p>よって、<InlineMath math="|x|" /> の弱微分は符号関数 <InlineMath math="\operatorname{sgn}x" /> である。<InlineMath math="x = 0" /> での値は、積分に影響しないので、測度 <InlineMath math="0" /> の集合の違いは無視される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (ヘヴィサイド関数は弱微分をもたない)">
                <p><InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="H = \mathbf{1}_{[0, 1)}" /> とする。<InlineMath math="H" /> が弱微分 <InlineMath math="v \in L^1_{\mathrm{loc}}" /> をもつと仮定すると、<InlineMath math="\displaystyle \int H\varphi'\, dx = \int_0^1\varphi'\, dx = -\varphi(0)" /> により、すべての <InlineMath math="\varphi" /> について、次が成り立つ。</p>
                <BlockMath math="\int_{-1}^1v\varphi\, dx = \varphi(0)" />
                <p>台が <InlineMath math="0" /> を含まない <InlineMath math="\varphi" /> を考えると、<InlineMath math="v = 0" /> がほとんどすべての <InlineMath math="x \ne 0" /> で成り立つ。したがって <InlineMath math="v = 0" /> a.e. で、すべての <InlineMath math="\varphi" /> について <InlineMath math="\varphi(0) = 0" /> となるが、これは矛盾である。ヘヴィサイド関数の微分は、関数ではなく、ディラックのデルタ（超関数）になる。</p>
            </ContentBox>

            <p className="leading-relaxed">弱微分は、存在すれば一意です。この一意性を示すために、テスト関数に関する基本補題を準備します。証明には、軟化子（なんかし、mollifier）という、関数をなめらかにする道具を使います。<InlineMath math="\eta(x) = c\exp\bigl(1/(|x|^2 - 1)\bigr)" />（<InlineMath math="|x| < 1" />）、<InlineMath math="\eta(x) = 0" />（<InlineMath math="|x| \ge 1" />）とし、<InlineMath math="\displaystyle \int\eta\, dx = 1" /> となるように <InlineMath math="c" /> を選びます。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\eta_\varepsilon(x) = \varepsilon^{-n}\eta(x/\varepsilon)" /> とおくと、<InlineMath math="\eta_\varepsilon \in C_c^\infty" /> で、台は球 <InlineMath math="B(0, \varepsilon)" /> に含まれ、<InlineMath math="\displaystyle \int\eta_\varepsilon\, dx = 1" /> です。</p>

            <ContentBox type="lemma" title="Lemma 1.1-1 (変分学の基本補題)">
                <p><InlineMath math="u \in L^1_{\mathrm{loc}}(\Omega)" /> がすべての <InlineMath math="\varphi \in C_c^\infty(\Omega)" /> について <InlineMath math="\displaystyle \int_\Omega u\varphi\, dx = 0" /> を満たすならば、ほとんどすべての <InlineMath math="x" /> で <InlineMath math="u(x) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ルベーグの微分定理（3-3 測度論 の Theorem 6.3-2）により、ほとんどすべての <InlineMath math="x \in \Omega" /> はルベーグ点、すなわち、<InlineMath math="\displaystyle \lim_{r \to 0}\dfrac{1}{|B(x, r)|}\int_{B(x, r)}|u(y) - u(x)|\, dy = 0" /> を満たす。そのようなルベーグ点 <InlineMath math="x" /> を固定し、<InlineMath math="\varepsilon" /> を <InlineMath math="B(x, \varepsilon) \subset \Omega" /> となるほど小さくとる。</p>
                <p><InlineMath math="\varphi(y) = \eta_\varepsilon(x - y)" /> はテスト関数なので、仮定により <InlineMath math="\displaystyle \int u(y)\eta_\varepsilon(x - y)\, dy = 0" /> である。<InlineMath math="\displaystyle \int\eta_\varepsilon = 1" /> を使うと、次を得る。</p>
                <BlockMath math="\begin{aligned}|u(x)| &= \left|\int\bigl(u(x) - u(y)\bigr)\eta_\varepsilon(x - y)\, dy\right| \\ &\le \frac{\|\eta\|_\infty}{\varepsilon^n}\int_{B(x, \varepsilon)}|u(y) - u(x)|\, dy\end{aligned}" />
                <p><InlineMath math="|B(x, \varepsilon)| = \omega_n\varepsilon^n" />（<InlineMath math="\omega_n" /> は単位球の体積）なので、右辺は <InlineMath math="\|\eta\|_\infty\omega_n" /> 倍の平均で、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="0" /> に近づく。よって、<InlineMath math="u(x) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、弱微分は一意に決まり、古典的な微分とも整合することが分かります。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (弱微分の一意性と整合性)">
                <p>(1) <InlineMath math="u" /> の <InlineMath math="\alpha" /> 階の弱微分は、存在すれば、ほとんどすべての点を除いて一意である。</p>
                <p>(2) <InlineMath math="u \in C^{|\alpha|}(\Omega)" /> ならば、古典的な偏導関数 <InlineMath math="\partial^\alpha u" /> が、<InlineMath math="u" /> の <InlineMath math="\alpha" /> 階の弱微分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="v, \tilde{v}" /> が弱微分ならば、すべての <InlineMath math="\varphi" /> について <InlineMath math="\displaystyle \int(v - \tilde{v})\varphi\, dx = 0" /> なので、Lemma 1.1-1 により、<InlineMath math="v = \tilde{v}" /> a.e. である。</p>
                <p>(2) <InlineMath math="\varphi" /> の台はコンパクトなので、<InlineMath math="|\alpha|" /> 回の部分積分で、境界項は現れない。各回で符号が <InlineMath math="-1" /> 倍されるので、<InlineMath math="\displaystyle \int u\partial^\alpha\varphi\, dx = (-1)^{|\alpha|}\int\partial^\alpha u\,\varphi\, dx" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">多変数の例で、各変数の弱微分を確かめます。</p>

            <ContentBox type="example" title="Example 1.1-3 (2 変数の例)">
                <p><InlineMath math="\Omega = \mathbb{R}^2" />、<InlineMath math="u(x, y) = |x|" /> とする。<InlineMath math="\varphi \in C_c^\infty(\mathbb{R}^2)" /> に対し、フビニの定理により、<InlineMath math="y" /> を固定して <InlineMath math="x" /> の積分を、Example 1.1-1 と同様に部分積分すると、次を得る。</p>
                <BlockMath math="\int_{\mathbb{R}^2}|x|\,\partial_x\varphi\, dx\,dy = -\int_{\mathbb{R}^2}\operatorname{sgn}(x)\,\varphi\, dx\,dy" />
                <p>また、<InlineMath math="\partial_yu" /> については、<InlineMath math="\displaystyle \int|x|\partial_y\varphi\, dy = 0" />（<InlineMath math="\varphi" /> の台がコンパクト）なので、弱微分は <InlineMath math="\partial_yu = 0" /> である。よって、弱勾配は <InlineMath math="\nabla u = (\operatorname{sgn}x, 0)" /> で、<InlineMath math="u" /> は <InlineMath math="x = 0" /> の直線上でなめらかでないが、弱微分は <InlineMath math="L^\infty" /> に属する。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="u(x) = |x|" /> とその弱微分 <InlineMath math="\operatorname{sgn}x" />（Example 1.1-1。原点でのくい違いは、積分に影響しない）</>}>
                <FigP11 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱微分の演算と、1 次元での特徴づけ</h2>

            <p className="leading-relaxed">弱微分でも、古典的な微分の基本的な規則が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (積の規則)">
                <p><InlineMath math="u \in L^1_{\mathrm{loc}}(\Omega)" /> が弱微分 <InlineMath math="\partial_iu \in L^1_{\mathrm{loc}}" /> をもち、<InlineMath math="\zeta \in C^\infty(\Omega)" /> とする。このとき、積 <InlineMath math="\zeta u" /> も弱微分をもち、次が成り立つ。</p>
                <BlockMath math="\partial_i(\zeta u) = \zeta\,\partial_iu + u\,\partial_i\zeta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi \in C_c^\infty(\Omega)" /> に対し、<InlineMath math="\zeta\varphi \in C_c^\infty(\Omega)" /> である。弱微分の定義を <InlineMath math="\zeta\varphi" /> に使うと、次を得る。</p>
                <BlockMath math="\begin{aligned}\int\zeta u\,\partial_i\varphi\, dx &= \int u\bigl(\partial_i(\zeta\varphi) - \varphi\,\partial_i\zeta\bigr)\, dx \\ &= -\int\bigl(\zeta\,\partial_iu + u\,\partial_i\zeta\bigr)\varphi\, dx\end{aligned}" />
                <p>これは、<InlineMath math="\zeta\partial_iu + u\partial_i\zeta" /> が <InlineMath math="\zeta u" /> の弱微分であることを意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 次元では、弱微分をもつことと、絶対連続であることが同値になります。これは、4-1 関数解析 の Definition 6.3-2 で定義した <InlineMath math="H^1(a, b)" /> が、この節の弱微分の空間と同じものであることを保証します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (1 次元での特徴づけ)">
                <p><InlineMath math="I = (a, b)" /> を区間とし、<InlineMath math="u \in L^1_{\mathrm{loc}}(I)" /> とする。<InlineMath math="u" /> が弱微分 <InlineMath math="v \in L^1_{\mathrm{loc}}(I)" /> をもつならば、<InlineMath math="x_0 \in I" /> と定数 <InlineMath math="c" /> があって、ほとんどすべての <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="u(x) = c + \int_{x_0}^xv(t)\, dt" />
                <p>特に、<InlineMath math="u" /> は（修正により）絶対連続な関数に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle w(x) = \displaystyle \int_{x_0}^xv(t)\, dt" /> とおく。<InlineMath math="w" /> は絶対連続で、ほとんどすべての点で <InlineMath math="w' = v" /> である。<InlineMath math="\varphi \in C_c^\infty(I)" /> に対し、フビニの定理により、次が成り立つ。</p>
                <BlockMath math="\int w\varphi'\, dx = -\int v\varphi\, dx" />
                <p>よって、<InlineMath math="w" /> の弱微分は <InlineMath math="v" /> で、<InlineMath math="g = u - w" /> の弱微分は <InlineMath math="0" /> である。すなわち、<InlineMath math="\displaystyle \int g\varphi'\, dx = 0" />（すべての <InlineMath math="\varphi" />）である。</p>
                <p><InlineMath math="g" /> が定数であることを示す。<InlineMath math="\varphi_0 \in C_c^\infty(I)" /> を、<InlineMath math="\displaystyle \int\varphi_0 = 1" /> となるように固定する。任意の <InlineMath math="\psi \in C_c^\infty(I)" /> に対し、<InlineMath math="\displaystyle \chi(x) = \displaystyle \int_a^x\bigl(\psi(t) - (\textstyle\int\psi)\varphi_0(t)\bigr)\, dt" /> は、<InlineMath math="\chi \in C_c^\infty(I)" />（両端で <InlineMath math="0" />）で、<InlineMath math="\chi' = \psi - (\int\psi)\varphi_0" /> である。したがって、次を得る。</p>
                <BlockMath math="\int g\psi\, dx = \Bigl(\int\psi\Bigr)\int g\varphi_0\, dx + \int g\chi'\, dx = c\int\psi\, dx" />
                <p>ここで、<InlineMath math="c = \displaystyle \int g\varphi_0\, dx" /> とおいた。<InlineMath math="\displaystyle \int(g - c)\psi = 0" /> がすべての <InlineMath math="\psi" /> で成り立つので、Lemma 1.1-1 により、<InlineMath math="g = c" /> a.e. である。よって、<InlineMath math="u = c + w" /> a.e. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">弱微分の考え方は、超関数の微分の特別な場合に当たります。両者の関係を、補足として述べます。</p>

            <ContentBox type="remark" title="弱微分と超関数の微分">
                <p>弱微分は、超関数（分布）の微分の特別な場合です。超関数 <InlineMath math="T" /> の微分 <InlineMath math="\partial^\alpha T" /> は、<InlineMath math="\langle\partial^\alpha T, \varphi\rangle = (-1)^{|\alpha|}\langle T, \partial^\alpha\varphi\rangle" /> で定義され、局所可積分関数 <InlineMath math="u" /> に対しては、これが再び局所可積分関数 <InlineMath math="v" /> で表されるとき、<InlineMath math="v" /> が弱微分です。Example 1.1-2 のように、弱微分をもたない関数の微分も、超関数としては存在します。</p>
                <p>多変数では、1 次元の Proposition 1.1-3 に相当する特徴づけは、「各座標方向の直線上で絶対連続（ほとんどすべての直線で）」という形になります（ACL 性）。ただし、この節では、そこまでは扱いません。次の節で、弱微分をもつ関数の空間にノルムを入れて、完備性を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、弱微分の定義と基本的な性質を調べました。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱微分は、部分積分の公式を定義に採用したもので、<InlineMath math="\displaystyle \int u\partial^\alpha\varphi = (-1)^{|\alpha|}\int v\varphi" /> を満たす <InlineMath math="v" /> である（Definition 1.1-1）。</li>
                    <li>弱微分は一意で、<InlineMath math="C^{|\alpha|}" /> 級関数では古典的な微分に一致する（Proposition 1.1-1）。<InlineMath math="|x|" /> は弱微分をもつが、ヘヴィサイド関数はもたない。</li>
                    <li>積の規則が成り立つ（Proposition 1.1-2）。1 次元では、弱微分をもつことは絶対連続であることと同値である（Proposition 1.1-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
