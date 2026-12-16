import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LimitsAndContinuity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                微分や積分を定義するには、極限の概念が必要です。複素数列や複素関数の極限は、絶対値を距離として用いれば実数の場合とまったく同じように定義できます。本節では数列・級数・関数の極限と連続性を整理し、のちに冪級数を扱うために一様収束を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この節で準備する事柄は、以後の章の証明で繰り返し使います。とくに、級数の絶対収束と一様収束は、冪級数を項ごとに微分したり積分したりしてよいことを保証する根拠になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複素数列と級数</h2>

            <p>
                数列の収束は、極限との距離が <InlineMath math="0" /> に近づくことで定めます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (複素数列の収束とコーシー列)">
                <p>複素数列 <InlineMath math="z_n" /> が <InlineMath math="\alpha \in \mathbb{C}" /> に<b>収束する（converge）</b>とは、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="N" /> が存在し、<InlineMath math="n \ge N" /> ならば <InlineMath math="|z_n - \alpha| < \varepsilon" /> となることをいう。このとき <InlineMath math="\displaystyle \lim_{n \to \infty} z_n = \alpha" /> または <InlineMath math="z_n \to \alpha" /> と書く。任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="N" /> が存在し、<InlineMath math="m, n \ge N" /> ならば <InlineMath math="|z_m - z_n| < \varepsilon" /> となる数列を<b>コーシー列（Cauchy sequence）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (収束と発散)">
                <p><InlineMath math="|z| < 1" /> なら <InlineMath math="|z^n - 0| = |z|^n \to 0" /> なので <InlineMath math="z^n \to 0" /> である。一方 <InlineMath math="i^n" /> は <InlineMath math="i, -1, -i, 1, i, \ldots" /> と周期的に変わり、<InlineMath math="|i^{n+1} - i^n| = |i^n||i - 1| = \sqrt{2}" /> なのでコーシー列ではない。後に示す Proposition 2.2-1 より、収束する数列はコーシー列なので、<InlineMath math="i^n" /> は収束しない。</p>

            </ContentBox>

            <p>
                複素数列の収束は、実部と虚部の収束に帰着できます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (実部・虚部による収束の判定と完備性)">
                <p>(1) <InlineMath math="z_n = x_n + iy_n" />、<InlineMath math="\alpha = a + bi" /> とすると、<InlineMath math="z_n \to \alpha" /> であるための必要十分条件は、<InlineMath math="x_n \to a" /> かつ <InlineMath math="y_n \to b" /> となることである。</p>
                <p className="mt-2">(2) 複素数列が収束するための必要十分条件は、それがコーシー列であることである（<InlineMath math="\mathbb{C}" /> の<b>完備性（completeness）</b>）。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 1.2-1 (3) と三角不等式より</p>
                <BlockMath math="\begin{aligned} |x_n - a| &\le |z_n - \alpha|, \\ |y_n - b| &\le |z_n - \alpha| \le |x_n - a| + |y_n - b| \end{aligned}" />
                <p className="mt-2">が成り立つ。左の2つの不等式から必要性が、右の不等式から十分性が従う。</p>
                <p className="mt-2">(2) <InlineMath math="z_n \to \alpha" /> なら、<InlineMath math="n, m \ge N" /> で <InlineMath math="|z_n - \alpha| < \varepsilon/2" /> となる <InlineMath math="N" /> をとると <InlineMath math="|z_m - z_n| < \varepsilon" /> である。逆に <InlineMath math="z_n" /> がコーシー列なら、<InlineMath math="|x_m - x_n| \le |z_m - z_n|" /> より <InlineMath math="x_n" /> は実数のコーシー列であり、実数の完備性（実解析）より収束する。<InlineMath math="y_n" /> も同様なので、(1) より <InlineMath math="z_n" /> は収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                無限個の複素数の和は、部分和の極限として定めます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (級数の収束と絶対収束)">
                <p>複素数列 <InlineMath math="z_n" /> に対し、部分和 <InlineMath math="\displaystyle S_N = \sum_{n=0}^{N} z_n" /> が収束するとき、級数 <InlineMath math="\displaystyle \sum_{n=0}^{\infty} z_n" /> は<b>収束する</b>といい、極限をその和とする。実数の級数 <InlineMath math="\sum |z_n|" /> が収束するとき、<InlineMath math="\sum z_n" /> は<b>絶対収束する（converge absolutely）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (等比級数)">
                <p><InlineMath math="z \neq 1" /> なら、部分和は <InlineMath math="S_N = 1 + z + \cdots + z^N = (1 - z^{N+1})/(1 - z)" /> である。<InlineMath math="|z| < 1" /> なら Example 2.2-1 より <InlineMath math="z^{N+1} \to 0" /> なので</p>
                <BlockMath math="\sum_{n=0}^{\infty} z^n = \frac{1}{1 - z} \qquad (|z| < 1)" />
                <p className="mt-2">である。<InlineMath math="|z| \ge 1" /> なら <InlineMath math="|z^n| \ge 1" /> なので、<InlineMath math="z^n = S_n - S_{n-1}" /> は <InlineMath math="0" /> に収束しない。級数が収束すれば <InlineMath math="S_n - S_{n-1} \to 0" /> となるはずなので、この級数は発散する。</p>

            </ContentBox>

            <p>
                絶対収束は、級数の収束を確かめる最も基本的な方法です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (絶対収束する級数の収束)">
                <p>絶対収束する級数は収束する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sum |z_n|" /> が収束するとし、<InlineMath math="\displaystyle T_N = \sum_{n=0}^{N} |z_n|" /> とおくと <InlineMath math="T_N" /> はコーシー列である。<InlineMath math="M > N" /> のとき三角不等式より</p>
                <BlockMath math="|S_M - S_N| = \left|\sum_{n=N+1}^{M} z_n\right| \le \sum_{n=N+1}^{M} |z_n| = T_M - T_N" />
                <p className="mt-2">なので、<InlineMath math="S_N" /> もコーシー列である。Proposition 2.2-1 (2) より <InlineMath math="S_N" /> は収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数の極限と連続性</h2>

            <p>
                関数の極限も、絶対値を用いて実数の場合と同じように定義します。
            </p>

            <ContentBox type="definition" title="Definition 2.2-3 (関数の極限と連続性)">
                <p><InlineMath math="f : S \to \mathbb{C}" /> とし、<InlineMath math="a" /> を <InlineMath math="S" /> の集積点とする。任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="z \in S" />、<InlineMath math="0 < |z - a| < \delta" /> ならば <InlineMath math="|f(z) - \alpha| < \varepsilon" /> となるとき、<InlineMath math="z \to a" /> のとき <InlineMath math="f(z)" /> は <InlineMath math="\alpha" /> に<b>収束する</b>といい、<InlineMath math="\displaystyle \lim_{z \to a} f(z) = \alpha" /> と書く。<InlineMath math="a \in S" /> とし、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="z \in S" />、<InlineMath math="|z - a| < \delta" /> ならば <InlineMath math="|f(z) - f(a)| < \varepsilon" /> となるとき、<InlineMath math="f" /> は <InlineMath math="a" /> で<b>連続（continuous）</b>であるという。<InlineMath math="S" /> の各点で連続な関数を <InlineMath math="S" /> 上の連続関数という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (極限の存在と非存在)">
                <p><InlineMath math="f(z) = \overline{z}^2/z" />（<InlineMath math="z \neq 0" />）は <InlineMath math="|f(z)| = |z|^2/|z| = |z|" /> なので、<InlineMath math="\delta = \varepsilon" /> とおけば <InlineMath math="0 < |z| < \delta" /> で <InlineMath math="|f(z)| < \varepsilon" /> となり、<InlineMath math="\displaystyle \lim_{z \to 0} f(z) = 0" /> である。一方 <InlineMath math="g(z) = \overline{z}/z" /> は、実軸上の <InlineMath math="z = x \neq 0" /> では <InlineMath math="g(x) = 1" />、虚軸上の <InlineMath math="z = iy \neq 0" /> では <InlineMath math="g(iy) = -iy/(iy) = -1" /> である。<InlineMath math="0" /> のどんな近傍にもこの両方の点があるので、<InlineMath math="\displaystyle \lim_{z \to 0} g(z)" /> は存在しない。<InlineMath math="z \to a" /> は平面上のあらゆる方向からの近づき方を含むので、方向によって異なる値に近づけば極限は存在しない。</p>

            </ContentBox>

            <p>
                連続関数どうしの演算は、再び連続関数を与えます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (連続関数の演算)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> が <InlineMath math="a" /> で連続なら、<InlineMath math="f + g" />、<InlineMath math="fg" /> は <InlineMath math="a" /> で連続であり、<InlineMath math="g(a) \neq 0" /> なら <InlineMath math="f/g" /> も <InlineMath math="a" /> で連続である。<InlineMath math="f" /> が <InlineMath math="a" /> で連続で、<InlineMath math="h" /> が <InlineMath math="f(a)" /> で連続なら、<InlineMath math="h \circ f" /> は <InlineMath math="a" /> で連続である。また <InlineMath math="f = u + iv" /> が <InlineMath math="a = x_0 + iy_0" /> で連続であるための必要十分条件は、<InlineMath math="u" /> と <InlineMath math="v" /> が <InlineMath math="(x_0, y_0)" /> で連続であることである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積については</p>
                <BlockMath math="\begin{aligned} |f(z)g(z) - f(a)g(a)| &\le |f(z)||g(z) - g(a)| \\ &\quad + |g(a)||f(z) - f(a)| \end{aligned}" />
                <p className="mt-2">と評価する。<InlineMath math="a" /> の近くで <InlineMath math="|f(z)| \le |f(a)| + 1" /> となるので、右辺は <InlineMath math="z \to a" /> で <InlineMath math="0" /> に近づく。和も三角不等式から同様である。商については <InlineMath math="1/g" /> の連続性を示せば積に帰着する。<InlineMath math="g(a) \neq 0" /> なので <InlineMath math="a" /> の近くで <InlineMath math="|g(z)| \ge |g(a)|/2" /> となり、</p>
                <BlockMath math="\begin{aligned} \left|\frac{1}{g(z)} - \frac{1}{g(a)}\right| &= \frac{|g(a) - g(z)|}{|g(z)||g(a)|} \\ &\le \frac{2|g(z) - g(a)|}{|g(a)|^2} \to 0 \end{aligned}" />
                <p className="mt-2">である。合成については、<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="h" /> の連続性から <InlineMath math="|w - f(a)| < \eta" /> なら <InlineMath math="|h(w) - h(f(a))| < \varepsilon" /> となる <InlineMath math="\eta" /> をとり、<InlineMath math="f" /> の連続性から <InlineMath math="|z - a| < \delta" /> なら <InlineMath math="|f(z) - f(a)| < \eta" /> となる <InlineMath math="\delta" /> をとればよい。最後の主張は、Proposition 2.2-1 の証明と同じ不等式 <InlineMath math="|u(x, y) - u(x_0, y_0)| \le |f(z) - f(a)| \le |u(x, y) - u(x_0, y_0)| + |v(x, y) - v(x_0, y_0)|" /> と、<InlineMath math="v" /> についての同様の不等式から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題より、多項式は <InlineMath math="\mathbb{C}" /> 上で連続であり、有理関数は分母が <InlineMath math="0" /> でない点で連続です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平面上の極限では、近づく方向や経路が無数にあります。どの近づき方でも同じ値になって初めて、極限が存在するといいます。この厳しさが、次節で定義する複素微分の性質を生み出します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一様収束</h2>

            <p>
                冪級数のような関数項の級数を扱うには、各点ごとの収束より強い「一様収束」が必要になります。
            </p>

            <ContentBox type="definition" title="Definition 2.2-4 (一様収束)">
                <p><InlineMath math="S" /> 上の関数列 <InlineMath math="f_n" /> が関数 <InlineMath math="f" /> に <InlineMath math="S" /> 上で<b>一様収束する（converge uniformly）</b>とは、</p>
                <BlockMath math="\sup_{z \in S} |f_n(z) - f(z)| \to 0 \qquad (n \to \infty)" />
                <p className="mt-2">となることをいう。関数項級数 <InlineMath math="\sum f_n" /> が <InlineMath math="S" /> 上で一様収束するとは、部分和の列が <InlineMath math="S" /> 上で一様収束することをいう。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (一様収束する場合としない場合)">
                <p><InlineMath math="f_n(z) = z^n" /> は <InlineMath math="D(0, 1)" /> の各点で <InlineMath math="0" /> に収束する（Example 2.2-1）。閉円板 <InlineMath math="\overline{D}(0, 1/2)" /> 上では <InlineMath math="\sup |z^n| = 2^{-n} \to 0" /> なので一様収束する。しかし <InlineMath math="D(0, 1)" /> 上では、<InlineMath math="|z|" /> を <InlineMath math="1" /> に近づければ <InlineMath math="|z^n|" /> はいくらでも <InlineMath math="1" /> に近くなるので <InlineMath math="\displaystyle \sup_{|z| < 1} |z^n| = 1" /> であり、一様収束しない。</p>

            </ContentBox>

            <p>
                一様収束は連続性を保ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (一様極限の連続性)">
                <p><InlineMath math="S" /> 上の連続関数の列 <InlineMath math="f_n" /> が <InlineMath math="f" /> に一様収束すれば、<InlineMath math="f" /> は <InlineMath math="S" /> 上で連続である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in S" /> と <InlineMath math="\varepsilon > 0" /> をとる。一様収束より、ある <InlineMath math="n" /> で <InlineMath math="\displaystyle \sup_S |f_n - f| < \varepsilon/3" /> となる。<InlineMath math="f_n" /> は <InlineMath math="a" /> で連続なので、<InlineMath math="|z - a| < \delta" /> なら <InlineMath math="|f_n(z) - f_n(a)| < \varepsilon/3" /> となる <InlineMath math="\delta > 0" /> がある。このとき</p>
                <BlockMath math="\begin{aligned} |f(z) - f(a)| &\le |f(z) - f_n(z)| + |f_n(z) - f_n(a)| \\ &\quad + |f_n(a) - f(a)| < \varepsilon \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一様収束を確かめるには、次の判定法が便利です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (ワイエルシュトラスの M 判定法)">
                <p><InlineMath math="S" /> 上の関数列 <InlineMath math="f_n" /> と実数列 <InlineMath math="M_n" /> が、すべての <InlineMath math="n" /> と <InlineMath math="z \in S" /> について <InlineMath math="|f_n(z)| \le M_n" /> を満たし、<InlineMath math="\sum M_n" /> が収束するとする。このとき <InlineMath math="\sum f_n" /> は <InlineMath math="S" /> 上で各点で絶対収束し、かつ一様収束する。これを<b>ワイエルシュトラスの M 判定法（Weierstrass M-test）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="z \in S" /> で <InlineMath math="\sum |f_n(z)| \le \sum M_n < \infty" /> なので、Proposition 2.2-2 より <InlineMath math="\sum f_n(z)" /> は収束する。その和を <InlineMath math="f(z)" /> とおくと、各 <InlineMath math="z \in S" /> について</p>
                <BlockMath math="\begin{aligned} \left|f(z) - \sum_{n=0}^{N} f_n(z)\right| &= \left|\sum_{n=N+1}^{\infty} f_n(z)\right| \\ &\le \sum_{n=N+1}^{\infty} M_n \end{aligned}" />
                <p className="mt-2">である。右辺は <InlineMath math="z" /> によらず、<InlineMath math="N \to \infty" /> で <InlineMath math="0" /> に近づくので、一様収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                M 判定法と Theorem 2.2-1 を組み合わせると、級数で定義された関数の連続性がわかります。
            </p>

            <ContentBox type="example" title="Example 2.2-5 (級数で定義された連続関数)">
                <p><InlineMath math="\overline{D}(0, 1)" /> 上で <InlineMath math="|z^n/n^2| \le 1/n^2" /> であり、<InlineMath math="\sum 1/n^2" /> は収束する。M 判定法より <InlineMath math="\displaystyle \sum_{n \ge 1} z^n/n^2" /> は <InlineMath math="\overline{D}(0, 1)" /> 上で一様収束する。部分和は多項式なので連続であり、Theorem 2.2-1 より和は <InlineMath math="\overline{D}(0, 1)" /> 上の連続関数である。</p>

            </ContentBox>

            <p>
                一様収束は、連続性だけでなく、極限と積分の交換も保証します。
            </p>

            <ContentBox type="remark" title="一様収束と積分">
                <p>実数の区間上の連続関数の列が一様収束すれば、積分と極限が交換できることは、実解析の基本事項です。同じことが Chapter 4 で定義する複素積分についても成り立ちます（Proposition 4.1-3）。この性質により、冪級数を項別に積分したり、積分の中の関数を級数に展開したりできます。これは Chapter 5 のテイラー展開や Chapter 6 のローラン展開の証明の鍵になります。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素数列の収束は実部と虚部の収束と同値であり、<InlineMath math="\mathbb{C}" /> は完備である。</li>
                    <li>絶対収束する級数は収束する。等比級数 <InlineMath math="\sum z^n" /> は <InlineMath math="|z| < 1" /> で <InlineMath math="1/(1 - z)" /> に収束する。</li>
                    <li>関数の極限は、平面上のあらゆる方向からの近づき方について同じ値に近づくことを要求する。</li>
                    <li>連続関数の一様極限は連続であり、M 判定法により級数の一様収束が確かめられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
