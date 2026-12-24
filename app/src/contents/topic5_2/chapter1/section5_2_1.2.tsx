import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SobolevSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、微分できない関数にも弱微分を定義しました。この節では、<InlineMath math="k" /> 階までの弱微分が <InlineMath math="L^p" /> に属する関数を集めて、ノルムを入れ、ソボレフ空間を定義します。偏微分方程式の解を探す場所として、関数解析の道具（完備性、反射性、弱収束）がそのまま使えるように、まず、完備なバナッハ空間であることを示します。</p>

            <p className="leading-relaxed">この節を通して、<InlineMath math="\Omega \subset \mathbb{R}^n" /> は開集合、<InlineMath math="k \ge 0" /> は整数、<InlineMath math="1 \le p \le \infty" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ソボレフ空間の定義</h2>

            <ContentBox type="definition" title={<span>Definition 1.2-1 (ソボレフ空間 <InlineMath math="W^{k,p}(\Omega)" />)</span>}>
                <p><b>ソボレフ空間</b>（Sobolev space）<InlineMath math="W^{k,p}(\Omega)" /> を、<InlineMath math="|\alpha| \le k" /> をみたすすべての <InlineMath math="\alpha" /> について、弱微分 <InlineMath math="D^\alpha u" /> が存在し、<InlineMath math="D^\alpha u \in L^p(\Omega)" /> となる関数 <InlineMath math="u \in L^p(\Omega)" /> の全体とする。そのノルムを、次で定める。</p>
                <BlockMath math="\|u\|_{W^{k,p}} = \Bigl(\sum_{|\alpha| \le k}\|D^\alpha u\|_{L^p}^p\Bigr)^{1/p} \qquad (1 \le p < \infty)" />
                <p><InlineMath math="p = \infty" /> では、<InlineMath math="\displaystyle \|u\|_{W^{k,\infty}} = \displaystyle \max_{|\alpha| \le k}\|D^\alpha u\|_{L^\infty}" /> とする。<InlineMath math="p = 2" /> のとき、<InlineMath math="H^k(\Omega) = W^{k,2}(\Omega)" /> と書き、内積 <InlineMath math="\displaystyle \langle u, v\rangle_{H^k} = \sum_{|\alpha| \le k}\int_\Omega D^\alpha u\,\overline{D^\alpha v}\, dx" /> を入れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (ノルムの計算)">
                <p><InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="u(x) = |x|" /> とする。弱微分は <InlineMath math="u' = \operatorname{sgn}x" />（Example 1.1-1）なので、<InlineMath math="u \in H^1(-1, 1)" /> で、次を得る。</p>
                <BlockMath math="\|u\|_{H^1}^2 = \int_{-1}^1x^2\, dx + \int_{-1}^11\, dx = \frac{2}{3} + 2 = \frac{8}{3}" />
                <p>また、<InlineMath math="W^{1,\infty}" /> のノルムは、<InlineMath math="\max(\|u\|_\infty, \|u'\|_\infty) = \max(1, 1) = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ノルムは、関数の大きさと、弱微分の大きさを、同時に測ります。<InlineMath math="k = 0" /> では、<InlineMath math="L^p" /> のノルムそのものです。<InlineMath math="k" /> を増やすほど、関数に求める滑らかさが強くなり、空間は小さくなります。</p>

            <p className="leading-relaxed">次の例は、ソボレフ空間の関数が、一般には、有界でも連続でもないことを示します。点で特異性をもつ関数の、ソボレフ空間への所属が、次元 <InlineMath math="n" /> と指数 <InlineMath math="p" /> で決まります。</p>

            <ContentBox type="example" title={<span>Example 1.2-2 (べき関数 <InlineMath math="|x|^\beta" />)</span>}>
                <p><InlineMath math="B = B(0, 1) \subset \mathbb{R}^n" /> とし、実数 <InlineMath math="\beta \ne 0" /> に対し、<InlineMath math="u(x) = |x|^\beta" /> とおく。次が成り立つ。</p>
                <BlockMath math="u \in W^{1,p}(B) \iff \beta > 1 - \frac{n}{p}" />
                <p>実際、<InlineMath math="x \ne 0" /> では、古典的な勾配 <InlineMath math="\nabla u = \beta|x|^{\beta-2}x" /> で、<InlineMath math="|\nabla u| = |\beta||x|^{\beta-1}" /> である。極座標で、<InlineMath math="\displaystyle \int_B|x|^{(\beta-1)p}\, dx = |S^{n-1}|\int_0^1r^{(\beta-1)p+n-1}\, dr" /> は、<InlineMath math="(\beta - 1)p + n > 0" /> のときに限り有限なので、<InlineMath math="\beta > 1 - n/p" /> が必要十分である。この条件のもとで、古典的な勾配が弱勾配でもあることは、小球 <InlineMath math="B(0, \varepsilon)" /> を除いて部分積分し、境界項が <InlineMath math="\|\varphi\|_\infty\varepsilon^\beta|S^{n-1}|\varepsilon^{n-1} \to 0" />（<InlineMath math="\beta + n - 1 > 0" /> による）となることから従う。</p>
                <p>たとえば、<InlineMath math="n = 3" />、<InlineMath math="p = 2" /> では、<InlineMath math="\beta > -1/2" /> なので、<InlineMath math="u = |x|^{-1/4}" /> は <InlineMath math="H^1(B)" /> に属するが、原点で有界でなく、連続でもない。</p>
            </ContentBox>

            <p className="leading-relaxed">領域の境界の近くでの振る舞いを調べるため、テスト関数で近似できる部分空間も定義します。</p>

            <ContentBox type="definition" title={<span>Definition 1.2-2 (空間 <InlineMath math="W_0^{k,p}(\Omega)" />)</span>}>
                <p><InlineMath math="C_c^\infty(\Omega)" /> の <InlineMath math="W^{k,p}(\Omega)" /> での閉包を、<InlineMath math="W_0^{k,p}(\Omega)" /> と書く。<InlineMath math="p = 2" /> では、<InlineMath math="H_0^k(\Omega) = W_0^{k,2}(\Omega)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-3 (区間での <InlineMath math="H_0^1" /> の元)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="u(x) = x(1 - x)" /> とする。<InlineMath math="\psi \in C^\infty(\mathbb{R})" /> を、<InlineMath math="t \le 1" /> で <InlineMath math="0" />、<InlineMath math="t \ge 2" /> で <InlineMath math="1" />、<InlineMath math="0 \le \psi \le 1" /> とし、<InlineMath math="\chi_m(x) = \psi(mx)\psi(m(1 - x))" /> とおく。<InlineMath math="\chi_mu \in C_c^\infty(0, 1)" /> である。</p>
                <p><InlineMath math="1 - \chi_m" /> の台は端点の近傍（長さ <InlineMath math="2/m" /> の 2 つの区間）に含まれ、<InlineMath math="u'" /> は有界なので、<InlineMath math="\|(1 - \chi_m)u'\|_2 \to 0" /> である。さらに、<InlineMath math="|\chi_m'| \le Cm" /> で、<InlineMath math="\chi_m'" /> の台上で <InlineMath math="|u| \le 2/m" /> なので、次を得る。</p>
                <BlockMath math="\|\chi_m'u\|_2^2 \le (Cm)^2\Bigl(\frac{2}{m}\Bigr)^2\cdot\frac{2}{m} \to 0" />
                <p>よって、<InlineMath math="\chi_mu \to u" /> が <InlineMath math="H^1" /> で成り立ち、<InlineMath math="u \in H_0^1(0, 1)" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備性と反射性</h2>

            <p className="leading-relaxed">偏微分方程式の解の存在を、関数解析の定理で示すには、空間が完備であることが必要です。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (ソボレフ空間の完備性)">
                <p><InlineMath math="W^{k,p}(\Omega)" /> は、バナッハ空間である。<InlineMath math="H^k(\Omega)" /> はヒルベルト空間で、<InlineMath math="W_0^{k,p}(\Omega)" /> はそれらの閉部分空間である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。ソボレフ空間のコーシー列は、各弱微分が <InlineMath math="L^p" /> のコーシー列になります。<InlineMath math="L^p" /> の完備性から、それぞれが極限をもつので、それらが元の関数の弱微分になることを、テスト関数との積分の極限で確かめます。</p>

            <ContentBox type="proof" title="Proof">
                <p>ノルムの公理は、ミンコフスキーの不等式（3-3 測度論 の Theorem 4.3-2）から従う。完備性を示すため、<InlineMath math="(u_m)" /> を <InlineMath math="W^{k,p}" /> のコーシー列とする。各 <InlineMath math="|\alpha| \le k" /> について、<InlineMath math="(D^\alpha u_m)" /> は <InlineMath math="L^p" /> のコーシー列なので、<InlineMath math="L^p" /> の完備性により、<InlineMath math="D^\alpha u_m \to u^\alpha" />（<InlineMath math="L^p" /> で）となる <InlineMath math="u^\alpha \in L^p" /> がある。<InlineMath math="u = u^0" /> とおく。</p>
                <p><InlineMath math="u^\alpha = D^\alpha u" /> を示す。<InlineMath math="\varphi \in C_c^\infty(\Omega)" /> に対し、<InlineMath math="\varphi, \partial^\alpha\varphi \in L^{p'}" />（<InlineMath math="p'" /> は共役指数）なので、ヘルダーの不等式により、<InlineMath math="L^p" /> での収束が積分の収束を与える。よって、弱微分の定義の式で <InlineMath math="m \to \infty" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\int u\,\partial^\alpha\varphi\, dx &= \lim_m\int u_m\,\partial^\alpha\varphi\, dx \\ &= (-1)^{|\alpha|}\lim_m\int D^\alpha u_m\,\varphi\, dx \\ &= (-1)^{|\alpha|}\int u^\alpha\varphi\, dx\end{aligned}" />
                <p>したがって、<InlineMath math="u \in W^{k,p}" /> で、<InlineMath math="u_m \to u" /> である。<InlineMath math="W_0^{k,p}" /> は、定義により閉部分空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">さらに、<InlineMath math="1 < p < \infty" /> では、関数解析の次の性質が成り立ち、最小化問題や弱収束の議論で使えます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (可分性と反射性)">
                <p><InlineMath math="1 \le p < \infty" /> のとき、<InlineMath math="W^{k,p}(\Omega)" /> は可分である。<InlineMath math="1 < p < \infty" /> のとき、<InlineMath math="W^{k,p}(\Omega)" /> と <InlineMath math="W_0^{k,p}(\Omega)" /> は反射的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> を、<InlineMath math="|\alpha| \le k" /> をみたす多重指数の個数とする。写像 <InlineMath math="T: W^{k,p}(\Omega) \to (L^p(\Omega))^N" /> を、<InlineMath math="Tu = (D^\alpha u)_{|\alpha| \le k}" /> で定める。ノルムを適切に選べば、<InlineMath math="T" /> は等長写像で、Theorem 1.2-1 により、像は閉部分空間である。<InlineMath math="L^p" /> は、有理数係数の階段関数で近似できるので、<InlineMath math="1 \le p < \infty" /> で可分である。可分な距離空間の部分集合は可分なので、<InlineMath math="T" /> の像は可分で、<InlineMath math="W^{k,p}" /> も可分である。</p>
                <p><InlineMath math="1 < p < \infty" /> では、<InlineMath math="L^p" /> は反射的（4-1 関数解析 の Theorem 5.4-3）で、有限個の積も反射的である。反射的な空間の閉部分空間は反射的（4-1 関数解析 の Proposition 5.4-1）なので、<InlineMath math="T" /> の像、したがって <InlineMath math="W^{k,p}" /> は反射的である。<InlineMath math="W_0^{k,p}" /> は閉部分空間なので、同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、ソボレフ空間 <InlineMath math="W^{1,p}" /> の性質のうち、反射性が後の章でどう使われるかを述べます。</p>

            <ContentBox type="remark" title="ソボレフ空間の位置づけ">
                <p>反射性は、有界列が弱収束する部分列をもつ（4-1 関数解析 の Theorem 5.4-4）ことを保証するので、第 5 章の変分法の直接法で本質的に使われます。<InlineMath math="p = 1" /> と <InlineMath math="p = \infty" /> では、反射性が成り立ちません。変分問題を <InlineMath math="W^{1,1}" /> で考えると、最小化列が弱収束する部分列をもたないことがあり、<InlineMath math="W^{1,p}" />（<InlineMath math="1 < p < \infty" />）を使う理由の 1 つです。</p>
                <p>ソボレフ空間は、微分可能な関数の空間 <InlineMath math="C^k(\bar{\Omega})" /> より大きく、<InlineMath math="L^p" /> の完備化になっています。<InlineMath math="C^\infty" /> 級関数による近似が可能であること（密度定理）は、次の節で調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、ソボレフ空間の定義と、完備性、反射性を調べました。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="W^{k,p}(\Omega)" /> は、<InlineMath math="k" /> 階までの弱微分が <InlineMath math="L^p" /> に属する関数の空間で、ノルムは <InlineMath math="\|u\|_{W^{k,p}}" /> である。<InlineMath math="H^k = W^{k,2}" /> はヒルベルト空間である（Definition 1.2-1）。</li>
                    <li><InlineMath math="|x|^\beta \in W^{1,p}(B)" /> となるのは、<InlineMath math="\beta > 1 - n/p" /> のときに限る（Example 1.2-2）。<InlineMath math="W_0^{k,p}" /> は、テスト関数で近似される元の空間である（Definition 1.2-2）。</li>
                    <li><InlineMath math="W^{k,p}" /> は完備で、<InlineMath math="1 \le p < \infty" /> で可分、<InlineMath math="1 < p < \infty" /> で反射的である（Theorem 1.2-1、Theorem 1.2-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
