import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MittagLefflerTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ワイエルシュトラスの定理は零点を指定しました。今度は極と、その近くでの発散の仕方（主要部）を指定します。ミッタク＝レフラーの定理は、そのような有理型関数がいつでも作れることを述べます。有理関数の部分分数分解の無限版です。</p>

            <p className="leading-relaxed">存在定理を示したあと、具体例として三角関数の展開を導き、一般の領域の場合も扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">有理関数は、部分分数に分解すれば、各極での主要部の和として書けました。極が無限個ある関数でも、同じ書き方をしたいのですが、単純に足すと収束しないことがあります。そこで補正項を引きます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定理と証明</h2>

            <ContentBox type="theorem" title="Theorem 7.4-1 (ミッタク＝レフラーの定理)">
                <p>相異なる点 <InlineMath math="b_n" /> が <InlineMath math="|b_n| \to \infty" /> を満たし、<InlineMath math="P_n" /> を定数項のない多項式とする。<InlineMath math="\mathbb{C}" /> 上の有理型関数で、極が <InlineMath math="b_n" /> のみで、<InlineMath math="b_n" /> における主要部が</p>
                <BlockMath math="P_n\left(\frac{1}{z - b_n}\right)" />
                <p>となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b_n \ne 0" /> としてよい（原点の分は最後に加える）。<InlineMath math="R_n(z) = P_n(1/(z-b_n))" /> は <InlineMath math="|z| < |b_n|" /> で正則だから、テイラー多項式 <InlineMath math="Q_n" /> を、<InlineMath math="|z| \le |b_n|/2" /> で <InlineMath math="|R_n - Q_n| < 2^{-n}" /> となるようにとれる。</p>
                <BlockMath math="f = \sum_{n=1}^\infty (R_n - Q_n)" />
                <p>とする。<InlineMath math="|z| \le r" /> では、<InlineMath math="|b_n| \ge 2r" /> となる項の和は一様収束して正則で、残りは有限個の有理関数である。よって <InlineMath math="f" /> は求める主要部をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="Q_n" /> は収束を作るための補正項です。主要部は変えません。与えられた主要部をもつ関数は、整関数の差を除いて一意です。</p>

            <ContentBox type="example" title="Example 7.4-1 (整数点の2位の極)">
                <p><InlineMath math="b_n = n" />、主要部 <InlineMath math="1/(z-n)^2" /> の場合は補正なしで収束し、<InlineMath math="\displaystyle \sum_{n \in \mathbb{Z}} (z-n)^{-2}" /> が解である。</p>
            </ContentBox>
            <p className="leading-relaxed">一般の定理が得られたので、最も重要な具体例に適用します。整数点に等しい形の極をもつ関数です。</p>

            <p className="leading-relaxed">この級数は、三角関数で表せます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (部分分数展開)">
                <p>整数でない <InlineMath math="z" /> で次が成り立つ。</p>
                <BlockMath math="\frac{\pi^2}{\sin^2\pi z} = \sum_{n=-\infty}^{\infty}\frac{1}{(z-n)^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="S(z)" />、差を <InlineMath math="h = \pi^2/\sin^2\pi z - S" /> とする。両辺とも周期 <InlineMath math="1" /> をもち、整数点での主要部は <InlineMath math="1/(z-n)^2" /> で一致するから、<InlineMath math="h" /> は整関数である。<InlineMath math="0 \le \mathrm{Re}\,z \le 1" />、<InlineMath math="|\mathrm{Im}\,z| \to \infty" /> では、左辺は <InlineMath math="0" /> に近づき、<InlineMath math="S(z)" /> の各項は <InlineMath math="0" /> に近づいて級数は一様に抑えられるので <InlineMath math="S \to 0" /> である。よって <InlineMath math="h" /> は有界で、リウヴィルの定理より定数、極限より <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これを積分すると、コタンジェントの展開と正弦の無限積が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (コタンジェントと正弦の展開)">
                <p>次の2式が成り立つ。第1式は整数でない <InlineMath math="z" />、第2式はすべての <InlineMath math="z" /> で成り立つ。</p>
                <BlockMath math="\pi\cot\pi z = \frac1z + \sum_{n=1}^\infty\frac{2z}{z^2 - n^2}" />
                <BlockMath math="\sin\pi z = \pi z\prod_{n=1}^\infty\left(1 - \frac{z^2}{n^2}\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式の右辺を <InlineMath math="T" /> とする。広義一様収束するので項別微分でき、<InlineMath math="T' = -S" /> である。左辺の導関数も <InlineMath math="-\pi^2/\sin^2\pi z" /> だから、差は定数である。両辺は奇関数なので定数は <InlineMath math="0" /> である。</p>
                <p>第2式の右辺を <InlineMath math="F" /> とすると、Theorem 7.1-3 より <InlineMath math="F'/F = T = \pi\cot\pi z" /> である。よって <InlineMath math="F/\sin\pi z" /> の対数微分は <InlineMath math="0" /> で定数である。<InlineMath math="z \to 0" /> で <InlineMath math="F/\sin\pi z \to 1" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特別な値を代入すると、有名な公式が現れます。</p>

            <ContentBox type="example" title="Example 7.4-2 (バーゼル問題とウォリス積)">
                <p>コタンジェントの展開を原点で比べると <InlineMath math="\pi z\cot\pi z = 1 - (\pi z)^2/3 - \cdots" /> と <InlineMath math="\displaystyle 1 - 2z^2\sum n^{-2} - \cdots" /> より <InlineMath math="\displaystyle \sum n^{-2} = \pi^2/6" /> である。正弦の積で <InlineMath math="z = 1/2" /> とすると</p>
                <BlockMath math="\frac{2}{\pi} = \prod_{n=1}^\infty\left(1 - \frac{1}{4n^2}\right)" />
                <p>となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでは平面全体で考えました。極の列が領域の境界にたまる場合にも、同じ問題を解くことができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の領域</h2>
            <p className="leading-relaxed">ルンゲの定理を使うと、任意の領域で同じことができます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-3 (領域上のミッタク＝レフラー定理)">
                <p><InlineMath math="D" /> を領域、<InlineMath math="b_n \in D" /> は <InlineMath math="D" /> 内に集積点をもたない相異なる点列とする。指定した主要部をもつ <InlineMath math="D" /> 上の有理型関数が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コンパクト集合の増大列 <InlineMath math="K_m" /> で <InlineMath math="D" /> を覆い、<InlineMath math="\hat{\mathbb{C}} \setminus K_m" /> の各成分が <InlineMath math="\hat{\mathbb{C}} \setminus D" /> の点を含むようにする（Theorem 7.3-2 の証明の集合）。<InlineMath math="K_m \setminus K_{m-1}" /> にある <InlineMath math="b_n" /> は有限個で、その主要部の和を <InlineMath math="g_m" /> とする。<InlineMath math="g_m" /> は <InlineMath math="K_{m-1}" /> の近傍で正則なので、Theorem 7.3-1 より、極が <InlineMath math="D" /> の外にある有理関数 <InlineMath math="q_m" /> で <InlineMath math="|g_m - q_m| < 2^{-m}" />（<InlineMath math="K_{m-1}" /> 上）となるものがある。<InlineMath math="\displaystyle \sum (g_m - q_m)" /> が求める関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">零点と極の指定を組み合わせると、正則関数の値の補間もできます。</p>

            <ContentBox type="example" title="Example 7.4-3 (補間)">
                <p>整数点で任意の値 <InlineMath math="c_n" /> をとる整関数を作る。<InlineMath math="s(z) = \sin\pi z" /> は整数で1位の零点をもつ。主要部 <InlineMath math="c_n/(s'(n)(z-n))" /> をもつ有理型関数 <InlineMath math="m" /> を Theorem 7.4-1 で作ると、<InlineMath math="s\,m" /> は整関数で <InlineMath math="n" /> での値は <InlineMath math="c_n" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="コホモロジーの言葉">
                <p>局所的に与えた主要部を、1つの大域的な関数にまとめる問題は、クザンの第1問題と呼ばれます。多変数では、領域の形によって解けないことがあります。この障害を測るために発展したのが層のコホモロジーです。第9章のリーマン＝ロッホの定理でも、コンパクト面の上で同じ障害が主役になります。</p>
            </ContentBox>
            <p className="leading-relaxed">零点の指定に続いて、極と主要部の指定もできるようになりました。局所的な情報から大域的な関数を組み立てるという問題は、多変数の関数論やリーマン面でも中心的な主題です。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指定した主要部をもつ有理型関数が構成できる（Theorem 7.4-1、Theorem 7.4-3）。</li>
                    <li><InlineMath math="\pi^2/\sin^2\pi z" /> と <InlineMath math="\pi\cot\pi z" /> は部分分数に展開できる（Proposition 7.4-1、Theorem 7.4-2）。</li>
                    <li>正弦関数は無限積 <InlineMath math="\displaystyle \pi z\prod(1 - z^2/n^2)" /> で表される（Theorem 7.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
