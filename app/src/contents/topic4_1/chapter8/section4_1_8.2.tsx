import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SelfAdjointAndUnitary() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">随伴との関係で作用素を分類します。自己共役作用素は実数の、ユニタリ作用素は絶対値 <InlineMath math="1" /> の複素数の、作用素における対応物です。本節では、その定義と、固有値や可逆性に関する基本性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己共役作用素</h2>
            <p className="leading-relaxed">エルミート行列にあたる作用素から始めます。</p>

            <ContentBox type="definition" title="Definition 8.2-1 (自己共役・歪自己共役作用素)">
                <p><InlineMath math="A \in B(H)" /> が</p>
                <BlockMath math="A^\ast = A" />
                <p>を満たすとき<b>自己共役（self-adjoint）</b>、またはエルミートであるという。</p>
                <BlockMath math="A^\ast = -A" />
                <p>を満たすとき<b>歪自己共役（skew-adjoint）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (代表的な例)">
                <p>実数値の有界関数 <InlineMath math="m" /> による掛け算作用素、直交射影、<InlineMath math="k(t,s) = \overline{k(s,t)}" /> を満たす核の積分作用素は自己共役である。<InlineMath math="\mathbb{C}" /> 上で <InlineMath math="A" /> が自己共役なら、<InlineMath math="iA" /> は歪自己共役である。</p>
            </ContentBox>
            <p className="leading-relaxed">任意の作用素は、実部と虚部に分けられます。<InlineMath math="A = (T + T^\ast)/2" />、<InlineMath math="B = (T - T^\ast)/(2i)" /> とおけば <InlineMath math="A, B" /> は自己共役で <InlineMath math="T = A + iB" /> です。自己共役性は、2次形式 <InlineMath math="\langle Ax,x\rangle" /> で判定できます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (2次形式による特徴づけ)">
                <p><InlineMath math="H" /> を複素ヒルベルト空間とする。<InlineMath math="A \in B(H)" /> が自己共役であることは、すべての <InlineMath math="x" /> で <InlineMath math="\langle Ax,x\rangle" /> が実数であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A^\ast = A" /> ならば <InlineMath math="\overline{\langle Ax,x\rangle} = \langle x, Ax\rangle = \langle Ax,x\rangle" /> である。逆に <InlineMath math="\langle Ax,x\rangle" /> が常に実数ならば、<InlineMath math="\langle Ax,x\rangle = \langle A^\ast x, x\rangle" /> なので、<InlineMath math="C = A - A^\ast" /> はすべての <InlineMath math="x" /> で <InlineMath math="\langle Cx,x\rangle = 0" /> を満たす。<InlineMath math="x" /> を <InlineMath math="x+y" /> と <InlineMath math="x+iy" /> に置き換えて展開すると <InlineMath math="\langle Cx,y\rangle + \langle Cy,x\rangle = 0" />、<InlineMath math="\langle Cx,y\rangle - \langle Cy,x\rangle = 0" /> を得る。よって <InlineMath math="\langle Cx,y\rangle = 0" />、すなわち <InlineMath math="C = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実ヒルベルト空間ではこの定理は成り立ちません。平面の90度回転は常に <InlineMath math="\langle Ax,x\rangle = 0" /> ですが、自己共役ではありません。自己共役作用素のノルムは、2次形式だけで計算できます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (自己共役作用素のノルム)">
                <p><InlineMath math="A" /> が自己共役ならば、次が成り立つ。</p>
                <BlockMath math="\|A\| = \sup_{\|x\| = 1} |\langle Ax, x\rangle|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="m" /> とする。<InlineMath math="m \le \|A\|" /> は明らかである。自己共役性より</p>
                <BlockMath math="\begin{aligned} 4\,\mathrm{Re}\,\langle Ax,y\rangle &= \langle A(x+y), x+y\rangle \\ &\quad - \langle A(x-y), x-y\rangle \end{aligned}" />
                <p>である。右辺は <InlineMath math="m(\|x+y\|^2 + \|x-y\|^2) = 2m(\|x\|^2 + \|y\|^2)" /> 以下である。<InlineMath math="\|x\| = 1" />、<InlineMath math="Ax \ne 0" /> のとき <InlineMath math="y = Ax/\|Ax\|" /> を代入すると <InlineMath math="4\|Ax\| \le 4m" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2次形式の符号によって、自己共役作用素に順序が入ります。</p>

            <ContentBox type="definition" title="Definition 8.2-2 (正作用素)">
                <p>自己共役作用素 <InlineMath math="A" /> が、すべての <InlineMath math="x" /> で</p>
                <BlockMath math="\langle Ax,x\rangle \ge 0" />
                <p>を満たすとき<b>正（positive）</b>であるといい、<InlineMath math="A \ge 0" /> と書く。<InlineMath math="A - B \ge 0" /> のとき <InlineMath math="A \ge B" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-2 (T*T は正)">
                <p>任意の <InlineMath math="T" /> に対し <InlineMath math="\langle T^\ast Tx, x\rangle = \|Tx\|^2 \ge 0" /> なので <InlineMath math="T^\ast T \ge 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己共役作用素の固有値と可逆性</h2>
            <p className="leading-relaxed">行列と同じく、固有値は実数です。さらに強く、実数でない <InlineMath math="\lambda" /> では <InlineMath math="A - \lambda I" /> が可逆になります。</p>

            <ContentBox type="theorem" title="Theorem 8.2-3 (自己共役作用素の基本性質)">
                <p><InlineMath math="A" /> を自己共役作用素とする。</p>
                <p>(1) <InlineMath math="A" /> の固有値は実数で、異なる固有値の固有ベクトルは直交する。</p>
                <p>(2) <InlineMath math="\mathrm{Im}\,\lambda \ne 0" /> ならば <InlineMath math="A - \lambda I" /> は有界な逆をもち、次が成り立つ。</p>
                <BlockMath math="\|(A - \lambda I)^{-1}\| \le \frac{1}{|\mathrm{Im}\,\lambda|}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="Ax = \lambda x" />、<InlineMath math="x \ne 0" /> ならば <InlineMath math="\lambda\|x\|^2 = \langle Ax,x\rangle" /> は実数である。<InlineMath math="Ay = \mu y" />、<InlineMath math="\mu \ne \lambda" /> ならば <InlineMath math="\lambda\langle x,y\rangle = \langle Ax,y\rangle = \langle x,Ay\rangle = \mu\langle x,y\rangle" /> なので <InlineMath math="\langle x,y\rangle = 0" /> である。</p>
                <p>(2) <InlineMath math="\lambda = a + ib" /> とする。<InlineMath math="\langle (A - a)x, ibx\rangle" /> は純虚数なので</p>
                <BlockMath math="\|(A - \lambda)x\|^2 = \|(A-a)x\|^2 + b^2\|x\|^2" />
                <p>である。よって <InlineMath math="\|(A-\lambda)x\| \ge |b|\,\|x\|" /> となり、<InlineMath math="A - \lambda" /> は単射で値域が閉である。値域の直交補空間は <InlineMath math="\mathrm{Ker}(A - \overline{\lambda})" /> で、同じ評価より <InlineMath math="\{0\}" /> である。したがって全単射で、逆のノルムは <InlineMath math="1/|b|" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第10章の言葉では、(2) は「自己共役作用素のスペクトルは実軸に含まれる」という主張です。次に、長さを保つ作用素を考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユニタリ作用素</h2>

            <ContentBox type="definition" title="Definition 8.2-3 (ユニタリ作用素と等長作用素)">
                <p><InlineMath math="U \in B(H)" /> が</p>
                <BlockMath math="U^\ast U = UU^\ast = I" />
                <p>を満たすとき<b>ユニタリ（unitary）</b>であるという。実の場合は<b>直交作用素</b>ともいう。</p>
                <BlockMath math="V^\ast V = I" />
                <p>を満たす <InlineMath math="V" /> を<b>等長作用素（isometry）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-3 (ユニタリな例とそうでない例)">
                <p><InlineMath math="|m| = 1" /> の掛け算作用素、<InlineMath math="L^2(\mathbb{R})" /> の平行移動、<InlineMath math="\ell^2(\mathbb{Z})" /> の両側シフト <InlineMath math="(Ux)_n = x_{n-1}" /> はユニタリである。右シフトは <InlineMath math="S_r^\ast S_r = I" /> だが <InlineMath math="S_rS_r^\ast \ne I" /> なので、等長だがユニタリでない。</p>
            </ContentBox>
            <p className="leading-relaxed">ユニタリ性は、内積を保つ全単射であることと言い換えられます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-4 (ユニタリ作用素の特徴と固有値)">
                <p><InlineMath math="U \in B(H)" /> がユニタリであることは、全射な等長写像であることと同値である。このとき固有値の絶対値は <InlineMath math="1" /> であり、<InlineMath math="|\lambda| \ne 1" /> ならば <InlineMath math="U - \lambda I" /> は可逆である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U^\ast U = I" /> はすべての <InlineMath math="x,y" /> で <InlineMath math="\langle Ux,Uy\rangle = \langle x,y\rangle" /> と同値で、偏極恒等式よりこれは等長性と同値である。ユニタリなら全射である。逆に全射な等長写像は全単射なので、<InlineMath math="U^\ast U = I" /> から <InlineMath math="U^\ast = U^{-1}" /> となる。固有値は <InlineMath math="\|Ux\| = \|x\|" /> より絶対値 <InlineMath math="1" /> である。<InlineMath math="|\lambda| < 1" /> なら <InlineMath math="U - \lambda = U(I - \lambda U^\ast)" />、<InlineMath math="|\lambda| > 1" /> なら <InlineMath math="U - \lambda = -\lambda(I - U/\lambda)" /> であり、ノイマン級数（Theorem 3.2-2）より可逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">自己共役作用素からは、指数関数によってユニタリ作用素が作れます。</p>

            <ContentBox type="example" title="Example 8.2-4 (指数関数)">
                <p>自己共役な <InlineMath math="A" /> に対し <InlineMath math="\displaystyle U(t) = e^{itA} = \sum_{n} (itA)^n/n!" /> はノルム収束する。随伴をとると <InlineMath math="U(t)^\ast = e^{-itA}" /> なので、<InlineMath math="U(t)" /> はユニタリで <InlineMath math="U(t+s) = U(t)U(s)" /> を満たす。非有界な <InlineMath math="A" /> の場合は第12章のストーンの定理で扱う。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="量子力学の観測量">
                <p>量子力学では、観測できる物理量は自己共役作用素で表され、その固有値（一般にはスペクトル）が測定値になります。固有値が実数であることはこの解釈に欠かせません。時間発展は、ハミルトニアン <InlineMath math="A" /> が生成するユニタリ作用素の族 <InlineMath math="e^{-itA}" /> で表され、ユニタリ性は確率の総和が保たれることを意味します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自己共役性は <InlineMath math="\langle Ax,x\rangle" /> が実であることと同値で、<InlineMath math="\|A\| = \sup|\langle Ax,x\rangle|" /> である（Theorem 8.2-1、Theorem 8.2-2）。</li>
                    <li>自己共役作用素は、実数でない <InlineMath math="\lambda" /> で <InlineMath math="A - \lambda I" /> が可逆になる（Theorem 8.2-3）。</li>
                    <li>ユニタリ作用素は全射な等長写像で、固有値は単位円上にある（Theorem 8.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
