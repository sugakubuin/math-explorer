import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VariationOfParameters() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.1、§3.2 では斉次方程式の解の構造を明らかにしました。本節では右辺 <InlineMath math="q(x)" /> のある非斉次方程式を扱います。非斉次方程式の解は、特殊解を一つ見つければ、斉次方程式の解を足すことですべて得られます。そして特殊解は、斉次方程式の基本解系から「定数変化法」で構成できます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非斉次方程式の一般解の構造</h2>

            <p>
                重ね合わせの原理（Theorem 3.1-1 (3)）により、非斉次方程式の二つの解の差は斉次方程式の解でした。このことから、非斉次方程式の解全体の形がわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (非斉次方程式の一般解)">
                <p><InlineMath math="y_p" /> を区間 <InlineMath math="I" /> 上の非斉次方程式 <InlineMath math="L[y] = q" /> の一つの解とし、<InlineMath math="\{\phi_1, \ldots, \phi_n\}" /> を斉次方程式 <InlineMath math="L[y] = 0" /> の基本解系とする。このとき、<InlineMath math="I" /> 上の関数 <InlineMath math="y" /> が <InlineMath math="L[y] = q" /> の解であるための必要十分条件は、ある定数 <InlineMath math="c_1, \ldots, c_n" /> について</p>
                <BlockMath math="y = y_p + c_1\phi_1 + \cdots + c_n\phi_n" />
                <p className="mt-2">と書けることである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y" /> が <InlineMath math="L[y] = q" /> の解ならば、Theorem 3.1-1 (3) より <InlineMath math="y - y_p" /> は斉次方程式の解であり、Theorem 3.2-3 より <InlineMath math="y - y_p = c_1\phi_1 + \cdots + c_n\phi_n" /> と書ける。</p>
                <p className="mt-2">逆に <InlineMath math="y = y_p + c_1\phi_1 + \cdots + c_n\phi_n" /> ならば、Theorem 3.1-1 (1) より</p>
                <BlockMath math="L[y] = L[y_p] + c_1L[\phi_1] + \cdots + c_nL[\phi_n] = q + 0 = q" />
                <p className="mt-2">となり、<InlineMath math="y" /> は解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                非斉次方程式の一般解は「特殊解 + 斉次方程式の一般解」という形をしています。簡単な例で確かめましょう。
            </p>

            <ContentBox type="example" title="Example 3.3-1 (一般解の構造の確認)">
                <p><InlineMath math="y'' - y = 1" /> を考える。定数関数 <InlineMath math="y_p = -1" /> は <InlineMath math="y_p'' - y_p = 0 + 1 = 1" /> をみたすので特殊解である。斉次方程式 <InlineMath math="y'' - y = 0" /> の基本解系は <InlineMath math="\{e^x, e^{-x}\}" />（Example 3.2-4）なので、Theorem 3.3-1 より一般解は</p>
                <BlockMath math="y = c_1e^x + c_2e^{-x} - 1" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                一般解の形を幾何学的に言い換えておきます。
            </p>

            <ContentBox type="remark" title="解全体はアフィン空間">
                <p>斉次方程式の解全体 <InlineMath math="S" /> は原点を通る <InlineMath math="n" /> 次元の部分空間でしたが、非斉次方程式の解全体は、<InlineMath math="S" /> を <InlineMath math="y_p" /> だけ平行移動した集合 <InlineMath math="y_p + S" /> です。これは連立1次方程式 <InlineMath math="A\boldsymbol{x} = \boldsymbol{b}" /> の解全体が「一つの解 + <InlineMath math="A\boldsymbol{x} = \boldsymbol{0}" /> の解全体」となることと全く同じ構造で、線形代数でいうアフィン部分空間です。特殊解の選び方は一通りではありませんが、どれを選んでも同じ集合が得られます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定数変化法の考え方（1階の場合）</h2>

            <p>
                特殊解を見つける一般的な方法が定数変化法です。まず1階の場合で考え方を見ましょう。斉次方程式の一般解に現れる任意定数を、<InlineMath math="x" /> の関数に置き換えて非斉次方程式に代入します。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (1階方程式の定数変化法)">
                <p><InlineMath math="y' + y = x" /> を解く。斉次方程式 <InlineMath math="y' + y = 0" /> の一般解は <InlineMath math="Ce^{-x}" /> である。定数 <InlineMath math="C" /> を関数 <InlineMath math="v(x)" /> に置き換えて <InlineMath math="y = v(x)e^{-x}" /> とおくと</p>
                <BlockMath math="y' + y = (v'e^{-x} - ve^{-x}) + ve^{-x} = v'e^{-x}" />
                <p className="mt-2">となるので、方程式は <InlineMath math="v' = xe^x" /> と同値である。部分積分で <InlineMath math="v = (x - 1)e^x + C" /> を得て</p>
                <BlockMath math="y = x - 1 + Ce^{-x}" />
                <p className="mt-2">が一般解である。検算すると <InlineMath math="y' + y = (1 - Ce^{-x}) + (x - 1 + Ce^{-x}) = x" /> となる。</p>

            </ContentBox>

            <p>
                <InlineMath math="v" /> の項が打ち消し合い、<InlineMath math="v'" /> だけの方程式になったことがこの方法の要点です。
            </p>

            <ContentBox type="remark" title="定数変化法の由来">
                <p>定数変化法（variation of parameters）はラグランジュが天体力学の摂動（せつどう）計算のために整理した方法です。1階線形方程式 <InlineMath math="y' + Py = Q" /> に適用すると、<InlineMath math="y = v(x)e^{-\int P\,dx}" /> から <InlineMath math="v' = Qe^{\int P\,dx}" /> が得られ、Theorem 1.2-1 と同じ公式になります。積分因子法と定数変化法は、同じ計算を別の見方で行っていることになります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定数変化法（2階の場合）</h2>

            <p>
                2階の方程式では、基本解系 <InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> の係数をともに関数 <InlineMath math="v_1(x)" />、<InlineMath math="v_2(x)" /> に置き換えます。未知関数が二つになるので、方程式のほかにもう一つ条件を課す余地があり、それを計算が簡単になるように選びます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (定数変化法の公式)">
                <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="p(x)" />、<InlineMath math="q(x)" />、<InlineMath math="r(x)" /> について、2階方程式</p>
                <BlockMath math="y'' + p(x)y' + q(x)y = r(x)" />
                <p className="mt-2">を考える。<InlineMath math="\{\phi_1, \phi_2\}" /> を斉次方程式の基本解系、<InlineMath math="W = W[\phi_1, \phi_2]" /> とする。<InlineMath math="v_1" />、<InlineMath math="v_2" /> を</p>
                <BlockMath math="v_1' = -\frac{\phi_2\,r}{W}, \quad v_2' = \frac{\phi_1\,r}{W}" />
                <p className="mt-2">をみたす関数とすると、<InlineMath math="y_p = v_1\phi_1 + v_2\phi_2" /> は特殊解である。たとえば <InlineMath math="x_0 \in I" /> として</p>
                <BlockMath math="y_p(x) = \int_{x_0}^{x}\frac{\phi_1(t)\phi_2(x) - \phi_1(x)\phi_2(t)}{W(t)}\,r(t)\,dt" />
                <p className="mt-2">は特殊解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.2-1 より <InlineMath math="W" /> は <InlineMath math="I" /> 上で 0 にならないので、右辺の関数は連続であり、<InlineMath math="v_1" />、<InlineMath math="v_2" /> は原始関数としてとれる。</p>
                <p className="mt-2">まず公式の由来を述べる。<InlineMath math="y = v_1\phi_1 + v_2\phi_2" /> とおき、補助条件 <InlineMath math="v_1'\phi_1 + v_2'\phi_2 = 0" /> を課すと <InlineMath math="y' = v_1\phi_1' + v_2\phi_2'" /> となる。これを微分して方程式に代入すると、<InlineMath math="\phi_1" />、<InlineMath math="\phi_2" /> が斉次方程式の解であることから <InlineMath math="v_1'\phi_1' + v_2'\phi_2' = r" /> が要求される。連立方程式</p>
                <BlockMath math="\begin{pmatrix} \phi_1 & \phi_2 \\ \phi_1' & \phi_2' \end{pmatrix}\begin{pmatrix} v_1' \\ v_2' \end{pmatrix} = \begin{pmatrix} 0 \\ r \end{pmatrix}" />
                <p className="mt-2">の係数行列の行列式は <InlineMath math="W \neq 0" /> なので、クラメルの公式により <InlineMath math="v_1' = -\phi_2r/W" />、<InlineMath math="v_2' = \phi_1r/W" /> を得る。</p>
                <p className="mt-2">次に、このように定めた <InlineMath math="y_p" /> が実際に解であることを確かめる。<InlineMath math="v_1'\phi_1 + v_2'\phi_2 = (-\phi_2\phi_1 + \phi_1\phi_2)r/W = 0" /> であるから</p>
                <BlockMath math="\begin{aligned} y_p' &= v_1\phi_1' + v_2\phi_2', \\ y_p'' &= v_1\phi_1'' + v_2\phi_2'' + v_1'\phi_1' + v_2'\phi_2' \end{aligned}" />
                <p className="mt-2">である。ここで <InlineMath math="v_1'\phi_1' + v_2'\phi_2' = (\phi_1\phi_2' - \phi_2\phi_1')r/W = r" /> である。したがって</p>
                <BlockMath math="\begin{aligned} y_p'' + py_p' + qy_p &= v_1(\phi_1'' + p\phi_1' + q\phi_1) \\ &\quad + v_2(\phi_2'' + p\phi_2' + q\phi_2) + r = r \end{aligned}" />
                <p className="mt-2">となる。積分による表示は、<InlineMath math="\displaystyle v_1(x) = -\int_{x_0}^x \phi_2r/W\,dt" />、<InlineMath math="\displaystyle v_2(x) = \int_{x_0}^x \phi_1r/W\,dt" /> と選んで <InlineMath math="v_1\phi_1 + v_2\phi_2" /> を一つの積分にまとめたものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式は、右辺 <InlineMath math="r(x)" /> がどのような連続関数でも使えるのが強みです。まず定数係数の例で計算してみましょう。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-3 (<InlineMath math="y'' + y = \tan x" />)</span>}>
                <p>区間 <InlineMath math="(-\pi/2, \pi/2)" /> で <InlineMath math="y'' + y = \tan x" /> を考える。<InlineMath math="\phi_1 = \cos x" />、<InlineMath math="\phi_2 = \sin x" />、<InlineMath math="W = 1" /> である（Example 3.2-1）。</p>
                <BlockMath math="\begin{aligned} v_1' &= -\sin x\tan x = -\frac{\sin^2 x}{\cos x} = \cos x - \sec x, \\ v_2' &= \cos x\tan x = \sin x \end{aligned}" />
                <p className="mt-2">より、<InlineMath math="v_1 = \sin x - \ln(\sec x + \tan x)" />、<InlineMath math="v_2 = -\cos x" /> ととれる（この区間で <InlineMath math="\sec x + \tan x > 0" />）。よって</p>
                <BlockMath math="\begin{aligned} y_p &= \cos x\bigl(\sin x - \ln(\sec x + \tan x)\bigr) - \sin x\cos x \\ &= -\cos x\,\ln(\sec x + \tan x) \end{aligned}" />
                <p className="mt-2">が特殊解であり、一般解は <InlineMath math="y = c_1\cos x + c_2\sin x - \cos x\,\ln(\sec x + \tan x)" /> である。</p>

            </ContentBox>

            <p>
                定数変化法は、係数が変数の方程式でも基本解系さえわかれば使えます。Example 3.1-1 の方程式に右辺を加えた例を計算します。
            </p>

            <ContentBox type="example" title="Example 3.3-4 (変数係数の方程式)">
                <p><InlineMath math="x^2y'' + xy' - y = x" />（<InlineMath math="x > 0" />）を考える。<InlineMath math="x^2" /> で割ると <InlineMath math="y'' + \frac{1}{x}y' - \frac{1}{x^2}y = \frac{1}{x}" /> であり、<InlineMath math="r = 1/x" /> である。基本解系 <InlineMath math="\phi_1 = x" />、<InlineMath math="\phi_2 = 1/x" />、<InlineMath math="W = -2/x" />（Example 3.2-3）を使うと</p>
                <BlockMath math="\begin{aligned} v_1' &= -\frac{(1/x)(1/x)}{-2/x} = \frac{1}{2x}, \\ v_2' &= \frac{x \cdot (1/x)}{-2/x} = -\frac{x}{2} \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="v_1 = \frac{1}{2}\ln x" />、<InlineMath math="v_2 = -\frac{x^2}{4}" /> である。よって <InlineMath math="y_p = \frac{x\ln x}{2} - \frac{x}{4}" /> であるが、<InlineMath math="-x/4" /> は斉次方程式の解なので、特殊解として <InlineMath math="y_p = \frac{x\ln x}{2}" /> をとれる。</p>
                <p className="mt-2">検算する。<InlineMath math="y_p' = \frac{\ln x + 1}{2}" />、<InlineMath math="y_p'' = \frac{1}{2x}" /> より</p>
                <BlockMath math="x^2y_p'' + xy_p' - y_p = \frac{x}{2} + \frac{x\ln x + x}{2} - \frac{x\ln x}{2} = x" />
                <p className="mt-2">となり、方程式をみたす。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「非斉次方程式と定数変化法」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「解の最大延長と大域的存在」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非斉次方程式の一般解は「特殊解 + 斉次方程式の一般解」であり、解全体はアフィン空間をなす（Theorem 3.3-1）。</li>
                    <li>定数変化法は、斉次方程式の一般解の任意定数を関数に置き換えて特殊解を求める方法である。</li>
                    <li>2階の場合、補助条件 <InlineMath math="v_1'\phi_1 + v_2'\phi_2 = 0" /> を課すと <InlineMath math="v_1' = -\phi_2r/W" />、<InlineMath math="v_2' = \phi_1r/W" /> が得られる（Theorem 3.3-2）。</li>
                    <li>定数変化法は右辺が任意の連続関数でも、係数が変数でも使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
