import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BrouwerDegreeSmoothCase() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">方程式 <InlineMath math="f(x) = y" /> に解があるかどうかを、解を求めずに判定する方法を考えます。1 変数の連続関数 <InlineMath math="f" /> が、区間の端点で <InlineMath math="f(a) < y < f(b)" /> を満たせば、中間値の定理により、解があります。この判定を、<InlineMath math="n" /> 次元に広げたものが、写像度（degree）です。写像度は、方程式の解を、符号つきで数えた整数で、境界での <InlineMath math="f" /> の振る舞いだけから決まります。</p>

            <p className="leading-relaxed">この節では、滑らかな写像について、写像度を定義します。方法は、<InlineMath math="y" /> が正則値であれば、解 <InlineMath math="x" /> ごとにヤコビ行列式の符号 <InlineMath math="\pm 1" /> を足すことです。正則値でない <InlineMath math="y" /> にも写像度を定めるために、サードの定理（正則値は至るところにあること）が必要で、<InlineMath math="n" /> 次元から <InlineMath math="n" /> 次元への写像の場合の証明を与えます。最後に、写像度を積分で表す公式を導き、次の節で、写像度が連続な変形で変わらないことを示す準備をします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則値と写像度の定義</h2>

            <p className="leading-relaxed">まず、ヤコビ行列式が <InlineMath math="0" /> にならない解の、符号を数えるための言葉を用意します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (臨界点と正則値)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な開集合、<InlineMath math="f: \overline{\Omega} \to \mathbb{R}^n" /> を、<InlineMath math="\overline{\Omega}" /> を含む開集合上で <InlineMath math="C^1" /> 級の写像とする（以下、<InlineMath math="f \in C^1(\overline{\Omega})" /> と書く）。ヤコビ行列式を <InlineMath math="J_f(x) = \det Df(x)" /> とする。<InlineMath math="J_f(x) = 0" /> となる点 <InlineMath math="x" /> を <InlineMath math="f" /> の<b>臨界点</b>といい、臨界点の像を<b>臨界値</b>という。<InlineMath math="y \in \mathbb{R}^n" /> が、<InlineMath math="f(x) = y" /> となるすべての <InlineMath math="x \in \overline{\Omega}" /> で <InlineMath math="J_f(x) \ne 0" /> を満たすとき、<InlineMath math="y" /> を<b>正則値</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (3 次関数の正則値)">
                <p><InlineMath math="\Omega = (-2, 2)" />、<InlineMath math="f(x) = x^3 - x" /> とする。<InlineMath math="J_f(x) = f'(x) = 3x^2 - 1" /> で、臨界点は <InlineMath math="x = \pm 1/\sqrt{3}" />、臨界値は <InlineMath math="f(\mp 1/\sqrt{3}) = \pm 2/(3\sqrt{3}) \approx \pm 0.385" /> である。<InlineMath math="y = 0" /> は、<InlineMath math="f(x) = 0" /> の解が <InlineMath math="-1" />、<InlineMath math="0" />、<InlineMath math="1" /> で、<InlineMath math="J_f" /> が <InlineMath math="2" />、<InlineMath math="-1" />、<InlineMath math="2" /> なので、正則値である。一方 <InlineMath math="y = 0.385\ldots" /> は、臨界値なので、正則値ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">正則値 <InlineMath math="y" /> では、解 <InlineMath math="x" /> は孤立しているので、有限個しかありません。実際、逆写像定理（2-2 微分積分学II の Theorem 9.2-2）により、各解 <InlineMath math="x" /> の近傍で、<InlineMath math="f" /> は単射になります。したがって解は孤立点で、<InlineMath math="\overline{\Omega}" /> はコンパクトなので、有限個です。解の個数を符号つきで数えたものが、写像度です。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (正則値での写像度)">
                <p><InlineMath math="f \in C^1(\overline{\Omega})" /> とし、<InlineMath math="y \notin f(\partial\Omega)" /> が正則値であるとする。<InlineMath math="y" /> における <InlineMath math="f" /> の<b>写像度</b>（<b>ブラウワーの写像度</b>）を、次で定める。</p>
                <BlockMath math="\deg(f, \Omega, y) = \sum_{x \in \Omega,\ f(x) = y}\operatorname{sgn}J_f(x)" />
                <p>解がないときは、和は空で、写像度は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (1 変数と複素平面の例)">
                <p>(1) Example 2.1-1 で、<InlineMath math="y = 0" /> のとき、<InlineMath math="x = -1, 0, 1" /> での符号は <InlineMath math="+1" />、<InlineMath math="-1" />、<InlineMath math="+1" /> で、<InlineMath math="\deg(f, (-2, 2), 0) = 1" /> である。この値は、<InlineMath math="f(-2) = -6 < 0 < 6 = f(2)" /> という境界での振る舞いに対応している。</p>
                <p>(2) <InlineMath math="\mathbb{R}^2 = \mathbb{C}" /> の単位円板 <InlineMath math="\Omega" /> で、<InlineMath math="f(z) = z^2" /> とする。<InlineMath math="y = 1/4" /> の解は <InlineMath math="z = \pm 1/2" /> で、<InlineMath math="J_f = |f'(z)|^2 = 4|z|^2 = 1 > 0" /> なので、<InlineMath math="\deg(f, \Omega, 1/4) = 2" /> である。<InlineMath math="f(z) = \bar{z}" />（複素共役）では、<InlineMath math="J_f = -1" /> なので、<InlineMath math="\deg(f, \Omega, y) = -1" />（<InlineMath math="|y| < 1" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">以上は、<InlineMath math="y" /> が正則値であるときだけの定義です。一般の <InlineMath math="y" /> に対する定義には、正則値が十分たくさんあることが必要で、その保証がサードの定理です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">サードの定理</h2>

            <ContentBox type="lemma" title={<span>Lemma 2.1-1 (サードの定理（<InlineMath math="n" /> 次元から <InlineMath math="n" /> 次元の場合）)</span>}>
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を開集合、<InlineMath math="f: \Omega \to \mathbb{R}^n" /> を <InlineMath math="C^1" /> 級とする。このとき、臨界値の集合 <InlineMath math="f(\{x \in \Omega : J_f(x) = 0\})" /> は、ルベーグ測度が <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z = \{x \in \Omega : J_f(x) = 0\}" /> とおく。<InlineMath math="\Omega" /> は、可算個の閉立方体で覆えるので、辺の長さ <InlineMath math="s" /> の閉立方体 <InlineMath math="Q \subset \Omega" /> について、<InlineMath math="f(Z \cap Q)" /> の測度が <InlineMath math="0" /> であることを示せばよい。</p>
                <p><InlineMath math="\displaystyle M = \max_Q\|Df\|" /> とし、<InlineMath math="\omega(\delta) = \sup\{\|Df(x) - Df(x')\| : x, x' \in Q,\ |x - x'| \le \delta\}" /> とおく。<InlineMath math="Df" /> は <InlineMath math="Q" /> で一様連続なので、<InlineMath math="\delta \to 0" /> のとき <InlineMath math="\omega(\delta) \to 0" /> である。<InlineMath math="Q" /> を、辺の長さ <InlineMath math="s/N" /> の <InlineMath math="N^n" /> 個の小立方体に分ける。小立方体 <InlineMath math="Q'" /> の直径を <InlineMath math="d = \sqrt{n}\,s/N" /> とし、<InlineMath math="Q'" /> が <InlineMath math="Z" /> の点 <InlineMath math="z" /> を含むとする。</p>
                <p><InlineMath math="Q'" /> の点 <InlineMath math="x" /> に対し、<InlineMath math="\phi(w) = f(w) - Df(z)w" /> に平均値の不等式（Proposition 1.3-1）を適用すると、<InlineMath math="|f(x) - f(z) - Df(z)(x - z)| \le \omega(d)\,d" /> である。<InlineMath math="J_f(z) = 0" /> なので、<InlineMath math="Df(z)" /> の像は、次元が <InlineMath math="n - 1" /> 以下の部分空間 <InlineMath math="V" /> に含まれ、<InlineMath math="|Df(z)(x - z)| \le Md" /> である。よって、<InlineMath math="f(Q')" /> は、<InlineMath math="f(z) + V" /> の中の半径 <InlineMath math="Md" /> の <InlineMath math="(n-1)" /> 次元球を、厚さ <InlineMath math="\omega(d)\,d" /> だけ膨らませた集合に含まれる。この集合の測度は、<InlineMath math="n" /> のみによる定数 <InlineMath math="c_n" /> について、<InlineMath math="c_n(M + 1)^{n-1}d^{\,n}\,\omega(d)" /> 以下である（<InlineMath math="\omega \le 1" /> としてよい）。</p>
                <p><InlineMath math="Z" /> の点を含む小立方体は高々 <InlineMath math="N^n" /> 個なので、<InlineMath math="f(Z \cap Q)" /> の外測度は、次の量以下である。<InlineMath math="N \to \infty" /> とすると、この量は <InlineMath math="0" /> に収束する。</p>
                <BlockMath math="\begin{aligned}&N^n \cdot c_n(M + 1)^{n-1}\Bigl(\frac{\sqrt{n}\,s}{N}\Bigr)^n\omega\Bigl(\frac{\sqrt{n}\,s}{N}\Bigr) \\ &\quad = c_n(M + 1)^{n-1}(\sqrt{n}\,s)^n\,\omega\Bigl(\frac{\sqrt{n}\,s}{N}\Bigr)\end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">サードの定理の内容を、最も簡単な関数で確かめます。</p>

            <ContentBox type="example" title="Example 2.1-3 (臨界値が測度 0 であることの確認)">
                <p><InlineMath math="f(x) = x^3 - x" />（<InlineMath math="\mathbb{R}" /> 上）では、臨界値は、<InlineMath math="\pm 2/(3\sqrt{3})" /> の 2 点だけで、測度は <InlineMath math="0" /> である。したがって、これ以外のすべての <InlineMath math="y" /> は正則値で、<InlineMath math="\deg" /> を、Definition 2.1-2 で定義できる。<InlineMath math="f(x) = x^2" /> では、臨界値は <InlineMath math="0" /> だけで、<InlineMath math="y > 0" /> では <InlineMath math="\deg(f, (-2, 2), y) = (+1) + (-1) = 0" /> となる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像度の積分表示</h2>

            <p className="leading-relaxed">正則値でない点でも写像度を定めるために、写像度を積分で表します。積分は、<InlineMath math="y" /> を少し動かしても連続に変わるので、定義を連続的に拡張できます。</p>

            <ContentBox type="lemma" title="Lemma 2.1-2 (積分表示)">
                <p><InlineMath math="f \in C^1(\overline{\Omega})" /> とし、<InlineMath math="y \notin f(\partial\Omega)" /> を正則値とする。このとき、ある <InlineMath math="\varepsilon_0 > 0" /> が存在して、<InlineMath math="0 < \varepsilon < \varepsilon_0" /> と、台が球 <InlineMath math="B_\varepsilon(0)" /> に含まれる連続関数 <InlineMath math="\varphi \ge 0" />、<InlineMath math="\displaystyle\int\varphi = 1" /> のすべてについて、次が成り立つ。</p>
                <BlockMath math="\deg(f, \Omega, y) = \int_\Omega\varphi(f(x) - y)\,J_f(x)\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = y" /> となる <InlineMath math="x \in \overline{\Omega}" /> は、<InlineMath math="\Omega" /> の中に有限個 <InlineMath math="x_1, \dots, x_m" /> ある（<InlineMath math="y \notin f(\partial\Omega)" />）。逆写像定理により、互いに交わらない開近傍 <InlineMath math="U_i \ni x_i" /> で、<InlineMath math="f|_{U_i}" /> が、開集合 <InlineMath math="f(U_i) \ni y" /> への微分同相写像で、<InlineMath math="J_f" /> が <InlineMath math="U_i" /> で一定の符号 <InlineMath math="\sigma_i" /> をもつものが取れる。</p>
                <p>ある <InlineMath math="\varepsilon_0" /> について、<InlineMath math="\displaystyle f^{-1}(B_{\varepsilon_0}(y)) \cap \overline{\Omega} \subset \bigcup_iU_i" /> かつ <InlineMath math="\displaystyle B_{\varepsilon_0}(y) \subset \bigcap_if(U_i)" /> となる。実際、前者が成り立たないとすると、<InlineMath math="\displaystyle x_k \in \overline{\Omega} \setminus \bigcup_iU_i" /> で <InlineMath math="f(x_k) \to y" /> となる列があり、部分列の極限 <InlineMath math="\displaystyle x \in \overline{\Omega} \setminus \bigcup_iU_i" /> は <InlineMath math="f(x) = y" /> を満たすが、これは <InlineMath math="x_i" /> の取り方に反する。</p>
                <p>すると、<InlineMath math="\varphi(f(x) - y)" /> は、<InlineMath math="\displaystyle \bigcup_iU_i" /> の外では <InlineMath math="0" /> なので、変数変換の公式（3-3 測度論 の Theorem 5.5-2）により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}&\int_\Omega\varphi(f(x) - y)J_f(x)\,dx \\ &\quad = \sum_i\sigma_i\int_{U_i}\varphi(f(x) - y)\,|J_f|\,dx \\ &\quad = \sum_i\sigma_i\int_{f(U_i)}\varphi(w - y)\,dw \\ &\quad = \sum_i\sigma_i\end{aligned}" />
                <p>最後の和が、<InlineMath math="\deg(f, \Omega, y)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積分表示の内容を、1 次元の例で確かめます。</p>

            <ContentBox type="example" title="Example 2.1-4 (1 次元での積分表示)">
                <p><InlineMath math="f(x) = x^3 - x" />、<InlineMath math="\Omega = (-2, 2)" />、<InlineMath math="y = 0" /> とし、<InlineMath math="\varphi" /> を、台が <InlineMath math="[-0.1, 0.1]" /> の、積分が <InlineMath math="1" /> の連続関数とする。<InlineMath math="\displaystyle \int_{-2}^2\varphi(f(x))f'(x)\,dx" /> は、置換 <InlineMath math="w = f(x)" /> により、<InlineMath math="\displaystyle \int_{f(-2)}^{f(2)}\varphi(w)\,dw = \int_{-6}^6\varphi(w)\,dw = 1" /> である。これは、Example 2.1-2 (1) の <InlineMath math="\deg = 1" /> に一致する。3 つの解の近傍での寄与は、<InlineMath math="+1" />、<InlineMath math="-1" />、<InlineMath math="+1" /> で、足して <InlineMath math="1" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">写像度の定義の意味を、幾何学的な観点から整理しておきます。</p>

            <ContentBox type="remark" title="写像度の幾何学的な意味">
                <p>写像度は、<InlineMath math="f" /> が <InlineMath math="\Omega" /> を、点 <InlineMath math="y" /> の周りに、符号つきで何回覆うかを表します。<InlineMath math="n = 2" />、<InlineMath math="\Omega" /> が円板、<InlineMath math="f" /> が複素数値関数のときは、境界 <InlineMath math="f|_{\partial\Omega}" /> が点 <InlineMath math="y" /> の周りを回る回数（回転数）に一致し、複素解析の偏角の原理の一般化にもなっています。<InlineMath math="n = 1" /> では、境界の 2 点での <InlineMath math="f - y" /> の符号だけから決まります（Example 2.1-2 (1)）。</p>
                <p>定義が、境界 <InlineMath math="\partial\Omega" /> での値を直接含まないのに、次節で見るように、写像度は境界での <InlineMath math="f" /> の値だけで決まります。この性質が、解の存在の保証に使えることの根拠になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、正則値での写像度を、解の符号つきの個数として定義し、サードの定理で、正則値が十分あることを確かめ、積分表示を導きました。次の節では、この積分表示を使って、写像度を一般の <InlineMath math="y" /> と連続な <InlineMath math="f" /> に拡張し、変形で不変であることを証明します。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則値での写像度は、解のヤコビ行列式の符号の和である（Definition 2.1-2）。</li>
                    <li>臨界値の集合は、測度が <InlineMath math="0" /> である（Lemma 2.1-1）。</li>
                    <li>正則値での写像度は、積分 <InlineMath math="\int\varphi(f - y)J_f\,dx" /> で表せる（Lemma 2.1-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
