import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function ContinuityAndDiscontinuity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章では、実数における関数（実数値関数）の連続性について、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法を用いた厳密な定義から出発し、その性質を探求します。
                直感的には「グラフが途切れていない」という性質である連続性ですが、厳密な定式化により、直感に反するような複雑な関数（至る所不連続な関数など）の振る舞いも正確に議論できるようになります。
                まずは、連続の定義そのものと、関数が連続でない場合（不連続点）の分類について見ていきましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">点における連続性</h2>

            <p>
                ある点における関数の連続性は、極限の概念を用いて定義されます。Chapter 3 で数列の極限を用いたように、ここでは実数の近傍を用いた <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法によって定式化します。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (点における連続性)">
                <p>
                    関数 <InlineMath math="f(x)" /> がその定義域の極限点 <InlineMath math="a" /> において<strong>連続</strong>（continuous）であるとは、
                    任意の正の実数 <InlineMath math="\varepsilon > 0" /> に対して、ある正の実数 <InlineMath math="\delta > 0" /> が存在し、
                </p>
                <BlockMath math="|x - a| < \delta \implies |f(x) - f(a)| < \varepsilon" />
                <p>
                    が成り立つことである。極限の記号を用いれば、以下のように表される。
                </p>
                <BlockMath math="\lim_{x \to a} f(x) = f(a)" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-1 (<InlineMath math="x^2" /> の連続性)</span>}>
                <p><InlineMath math="f(x) = x^2" /> が任意の点 <InlineMath math="a" /> で連続であることを示す。<InlineMath math="|x^2 - a^2| = |x - a||x + a|" /> であり、<InlineMath math="|x - a| < 1" /> のとき <InlineMath math="|x + a| \le |x - a| + 2|a| < 2|a| + 1" /> である。したがって、<InlineMath math="\varepsilon > 0" /> に対して</p>
                <BlockMath math="\delta = \min\left\{1,\ \dfrac{\varepsilon}{2|a| + 1}\right\}" />
                <p className="mt-2">とおけば、<InlineMath math="|x - a| < \delta" /> のとき</p>
                <BlockMath math="|x^2 - a^2| < (2|a| + 1)\cdot\dfrac{\varepsilon}{2|a| + 1} = \varepsilon" />
            </ContentBox>

            <p>
                この定義は、入力 <InlineMath math="x" /> を <InlineMath math="a" /> に近づければ、出力 <InlineMath math="f(x)" /> もいくらでも <InlineMath math="f(a)" /> に近づくということを厳密に述べています。
                もし、関数の定義域内のすべての点で関数が連続である場合、その関数を単に<strong>連続関数</strong>と呼びます。
                次節 §4.2 以降で連続関数の性質を詳しく調べますが、ここでは連続でない場合、すなわち不連続点について分類してみましょう。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (数列による連続性の特徴づけ)">
                <p>関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> で連続であることは、<InlineMath math="a" /> に収束する定義域内の任意の数列 <InlineMath math="\{x_n\}" /> について <InlineMath math="f(x_n) \to f(a)" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> で連続であるとし、<InlineMath math="x_n \to a" /> とする。<InlineMath math="\varepsilon > 0" /> に対応する <InlineMath math="\delta > 0" /> をとり、<InlineMath math="n \ge N" /> ならば <InlineMath math="|x_n - a| < \delta" /> となる <InlineMath math="N" /> をとれば、<InlineMath math="n \ge N" /> のとき <InlineMath math="|f(x_n) - f(a)| < \varepsilon" /> となる。</p>
                <p className="mt-2">逆に <InlineMath math="f" /> が <InlineMath math="a" /> で連続でないとする。このとき、ある <InlineMath math="\varepsilon_0 > 0" /> があって、どんな <InlineMath math="\delta > 0" /> に対しても <InlineMath math="|x - a| < \delta" /> かつ <InlineMath math="|f(x) - f(a)| \ge \varepsilon_0" /> となる <InlineMath math="x" /> が存在する。<InlineMath math="\delta = 1/n" /> に対する点を <InlineMath math="x_n" /> とすると、<InlineMath math="x_n \to a" /> であるが <InlineMath math="f(x_n) \not\to f(a)" /> となり、右辺の条件に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 4.1-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-2 (数列による不連続性の証明)">
                <p><InlineMath math="f(x) = \sin(1/x)" /> (<InlineMath math="x \neq 0" />)、<InlineMath math="f(0) = 0" /> が <InlineMath math="x = 0" /> で連続でないことを示す。<InlineMath math="x_n = \dfrac{1}{2n\pi + \pi/2}" /> とおくと、<InlineMath math="x_n \to 0" /> であるが、<InlineMath math="f(x_n) = \sin(2n\pi + \pi/2) = 1" /> であるから <InlineMath math="f(x_n) \to 1 \neq 0 = f(0)" /> となる。Proposition 4.1-1 により、<InlineMath math="f" /> は <InlineMath math="0" /> で連続でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不連続点の分類</h2>

            <p>
                関数 <InlineMath math="f(x)" /> が点 <InlineMath math="a" /> において不連続である場合、その原因はいくつか考えられます。（1）極限値 <InlineMath math="\displaystyle \lim_{x \to a} f(x)" /> が存在しない場合、（2）極限値は存在するが値 <InlineMath math="f(a)" /> と一致しない場合などです。これらに基づき、不連続点を分類します。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (不連続点の分類)">
                <p>
                    関数 <InlineMath math="f(x)" /> が点 <InlineMath math="a" /> で不連続であるとき、点 <InlineMath math="a" /> は以下のように分類される。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2">
                    <li>
                        <strong>除去可能不連続点</strong> (Removable discontinuity): <br />
                        極限 <InlineMath math="\displaystyle \lim_{x \to a} f(x)" /> は存在するが、関数値 <InlineMath math="f(a)" /> と一致しない、あるいは <InlineMath math="f(a)" /> が定義されていない。
                        関数値を再定義する（または追加する）ことで連続にすることができる。
                    </li>
                    <li>
                        <strong>跳躍不連続点</strong> (Jump discontinuity): <br />
                        右側極限 <InlineMath math="\displaystyle \lim_{x \to a+0} f(x)" /> と左側極限 <InlineMath math="\displaystyle \lim_{x \to a-0} f(x)" /> は共に存在するが、それらが互いに異なる。
                    </li>
                    <li>
                        <strong>本質的不連続点</strong> (Essential discontinuity): <br />
                        左側極限あるいは右側極限の少なくとも一方が存在しない（無限大への発散も極限が存在しないケースとして扱う）。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (不連続点の分類の確認)">
                <p><InlineMath math="f(x) = \dfrac{x^2 - 1}{x - 1}" /> (<InlineMath math="x \neq 1" />)、<InlineMath math="f(1) = 0" /> は、<InlineMath math="x \neq 1" /> で <InlineMath math="f(x) = x + 1" /> であるから <InlineMath math="\displaystyle \lim_{x \to 1} f(x) = 2 \neq f(1)" /> となり、<InlineMath math="x = 1" /> は除去可能不連続点である。符号関数 <InlineMath math="\mathrm{sgn}(x)" />（<InlineMath math="x > 0" /> で <InlineMath math="1" />、<InlineMath math="x = 0" /> で <InlineMath math="0" />、<InlineMath math="x < 0" /> で <InlineMath math="-1" /> をとる関数）は <InlineMath math="x = 0" /> で右側極限 <InlineMath math="1" />、左側極限 <InlineMath math="-1" /> をもつので跳躍不連続点である。<InlineMath math="\sin(1/x)" /> は <InlineMath math="x \to 0" /> で、<InlineMath math="x_n = 1/(2n\pi)" /> では <InlineMath math="0" />、<InlineMath math="x_n' = 1/(2n\pi + \pi/2)" /> では <InlineMath math="1" /> に近づくので極限が存在せず、本質的不連続点である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>不連続点の型。<InlineMath math="(x^2-1)/(x-1)" /> の除去可能な不連続点、符号関数の跳躍不連続点、<InlineMath math="\sin(1/x)" /> の第2種（振動）の不連続点。</>}>
                <Fig4_1_1 />
            </Figure>

            <p>
                不連続点の分類は、関数の形状や性質を理解する上で重要です。除去可能不連続点は「穴が開いている」状態、跳躍不連続点は「段差がある」状態、本質的不連続点は振動が激しすぎたり漸近線を持ったりして「値が定まらない」状態と言えます。
            </p>

            <ContentBox type="remark" title="右側極限・左側極限について">
                <p>右側極限 <InlineMath math="\displaystyle \lim_{x \to a+0} f(x) = L" /> とは、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> が存在し、</p>
                <BlockMath math="a < x < a + \delta \implies |f(x) - L| < \varepsilon" />
                <p className="mt-2">が成り立つことです。左側極限も同様に定義されます。
                    両極限が存在し、一致する場合にのみ、通常の極限 <InlineMath math="\displaystyle \lim_{x \to a} f(x)" /> が存在します。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反例</h2>

            <p>
                最後に、ある意味で「極端な」不連続性を持つ関数の代表例であるディリクレ関数を紹介します。
                この関数は、我々の直感的な「グラフが描ける関数」からは大きく逸脱していますが、実数の性質（有理数と無理数の稠密性）を如実に反映した数学的に重要な例です。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (ディリクレ関数)">
                <p>
                    <strong>ディリクレ関数</strong> (Dirichlet function) <InlineMath math="D(x)" /> を次のように定義する。
                </p>
                <BlockMath math="D(x) = \begin{cases} 1 & (x \in \mathbb{Q}) \\ 0 & (x \in \mathbb{R} \setminus \mathbb{Q}) \end{cases}" />
                <p>
                    この関数は、有理数で 1、無理数で 0 をとる関数である。
                    実は、この関数 <InlineMath math="D(x)" /> は<strong>すべての実数において不連続</strong>（より正確には本質的不連続）である。
                </p>
                <div className="mt-4 font-semibold">証明の概略:</div>
                <p className="mt-2">
                    任意の点 <InlineMath math="a \in \mathbb{R}" /> をとる。<InlineMath math="a" /> へのいかなる近傍 <InlineMath math="(a - \delta, a + \delta)" /> を考えても、
                    Chapter 2 で学んだ有理数の稠密性および無理数の稠密性より、その近傍内には必ず有理数と無理数の両方が無限に存在する。
                    したがって、関数値は 0 と 1 を激しく振動し、いかなる値にも収束しない。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-5 (トマエ関数（Thomae's function）)">
                <p><InlineMath math="f(x) = 1/q" />（<InlineMath math="x = p/q" /> が既約分数で <InlineMath math="q \ge 1" />）、<InlineMath math="f(x) = 0" />（<InlineMath math="x" /> が無理数）で定まる関数を考える。有理数 <InlineMath math="x_0 = p/q" /> では、<InlineMath math="x_0" /> の任意の近傍に無理数があり、そこで <InlineMath math="f = 0" /> であるが <InlineMath math="f(x_0) = 1/q > 0" /> であるから、<InlineMath math="x_0" /> で不連続である。無理数 <InlineMath math="a" /> では連続である。<InlineMath math="\varepsilon > 0" /> とすると、<InlineMath math="(a - 1, a + 1)" /> に含まれる有理数 <InlineMath math="p/q" /> で <InlineMath math="q \le 1/\varepsilon" /> をみたすものは（各 <InlineMath math="q" /> について <InlineMath math="p" /> は有限個であるから）有限個である。<InlineMath math="a" /> はこれらのいずれとも異なるので、<InlineMath math="\delta > 0" /> を、<InlineMath math="(a - \delta, a + \delta)" /> がこれらを含まず <InlineMath math="\delta \le 1" /> をみたすようにとれる。このとき <InlineMath math="|x - a| < \delta" /> ならば、<InlineMath math="x" /> が無理数のとき <InlineMath math="f(x) = 0" />、<InlineMath math="x = p/q" /> のとき <InlineMath math="q > 1/\varepsilon" /> より <InlineMath math="f(x) < \varepsilon" /> となり、<InlineMath math="|f(x) - f(a)| < \varepsilon" /> である。</p>
            </ContentBox>

            <p>
                ディリクレ関数の例からもわかるように、実解析における関数は、必ずしも視覚的に理解しやすいものばかりではありません。
                しかし、このような関数を明確に議論できることこそが、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法をはじめとする厳密な実数論の強力さを示しています。
                次節では、より具体的な連続関数の代数演算や合成について、その連続性がどのように保たれるかを見ていきます。
            </p>

            <ContentBox type="remark" title="連続点の集合の複雑さ">
                <p>トマエ関数は、連続点が無理数全体、不連続点が有理数全体となる関数です。一方、「連続点が有理数全体で不連続点が無理数全体」となる関数は存在しません（その証明は測度論やベールのカテゴリー定理を用いて与えられます）。このように、連続性という素朴な性質の裏には、実数の構造に関する深い事実が隠れています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「連続性と不連続点の分類」の内容を、次にまとめます。続く §4.2 では「連続関数の代数的性質と合成」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>点における連続性は、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法（あるいは極限）を用いて厳密に定義される。</li>
                    <li>不連続点は、極限の存在や関数値との一致状況により、除去可能不連続点・跳躍不連続点・本質的不連続点に分類される。</li>
                    <li>ディリクレ関数のように、定義域の「至る所で不連続」となるような極端な関数が存在する。</li>
                    <li>連続性は数列を用いて特徴づけられ (Proposition 4.1-1)、トマエ関数のように連続点と不連続点が稠密に混在する関数も存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
