import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function DefiniteIntegral() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                不定積分が「微分の逆演算」という代数的な操作であったのに対し、<strong>定積分</strong>は「曲線の下の面積を求める」という幾何学的な動機から定義されます。
                本節では、区間を細かく分割して長方形の面積を足し合わせる<strong>リーマン和</strong>による定積分の厳密な定義を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 分割とリーマン和
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">分割とリーマン和</h2>

            <p>
                グラフで囲まれた面積を、有限個の細長い長方形で近似して計算するアイデアです。
            </p>

            <p className="leading-relaxed">長方形や三角形の面積は公式で求まりますが、曲線で囲まれた図形には、そのような公式がありません。そこで、幅の狭い長方形を並べて図形を覆い、長方形の面積の和で近似します。幅を狭くするほど、はみ出しや隙間は小さくなります。</p>

            <ContentBox type="definition" title="Definition 3.2-1 （区間の分割）">
                <p>
                    閉区間 <InlineMath math="[a, b]" /> に対し、いくつかの点 <InlineMath math="x_i" /> をとって
                </p>
                <BlockMath math="a = x_0 < x_1 < x_2 < \dots < x_{n-1} < x_n = b" />
                <p>
                    と細分することを、区間 <InlineMath math="[a, b]" /> の<strong>分割 (Partition)</strong> といい、この分割を <InlineMath math="\Delta" /> で表す。
                    また、各小区間 <InlineMath math="[x_{i-1}, x_i]" /> の幅を <InlineMath math="\Delta x_i = x_i - x_{i-1}" /> とし、
                    その最大幅を <InlineMath math="\displaystyle |\Delta| = \max_{1 \le i \le n} \Delta x_i" /> と書く。<InlineMath math="|\Delta|" /> を分割の<strong>大きさ</strong>または<strong>細かさ</strong>と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 （等分割）">
                <p>
                    <InlineMath math="[0, 1]" /> を <InlineMath math="n" /> 等分する分割は <InlineMath math="x_i = i/n" />（<InlineMath math="i = 0, 1, \ldots, n" />）であり、<InlineMath math="\Delta x_i = 1/n" />、<InlineMath math="|\Delta| = 1/n" /> である。
                    一方、<InlineMath math="0 < 0.1 < 0.5 < 1" /> という分割では、小区間の幅は <InlineMath math="0.1, 0.4, 0.5" /> なので <InlineMath math="|\Delta| = 0.5" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">分割の各小区間に長方形を立てるには、高さを決める必要があります。高さには、その小区間の中の1点における関数の値を使います。どの点を選んでもよい、という自由を残しておくことが、あとの定義で重要になります。</p>

            <ContentBox type="definition" title="Definition 3.2-2 （リーマン和）">
                <p>
                    関数 <InlineMath math="f(x)" /> と区間 <InlineMath math="[a, b]" /> の分割 <InlineMath math="\Delta" /> が与えられたとする。
                    各小区間 <InlineMath math="[x_{i-1}, x_i]" /> の中から代表点 (標本点) <InlineMath math="\xi_i" /> （<InlineMath math="x_{i-1} \le \xi_i \le x_i" />）を任意に選ぶ。
                    このとき、長方形の面積の総和
                </p>
                <BlockMath math="S = \sum_{i=1}^n f(\xi_i) \Delta x_i" />
                <p>
                    を、関数 <InlineMath math="f(x)" /> の分割 <InlineMath math="\Delta" /> と代表点 <InlineMath math="\xi_i" /> に対する<strong>リーマン和 (Riemann sum)</strong> と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 （リーマン和の計算）">
                <p>
                    <InlineMath math="f(x) = x^2" /> を <InlineMath math="[0, 1]" /> で考え、4等分した分割と、各小区間の右端 <InlineMath math="\xi_i = i/4" /> を代表点にとると、
                </p>
                <BlockMath math="S = \frac{1}{4}\left(\frac{1}{16} + \frac{4}{16} + \frac{9}{16} + \frac{16}{16}\right) = \frac{30}{64} = 0.46875" />
                <p>
                    である。左端 <InlineMath math="\xi_i = (i-1)/4" /> を代表点にとると <InlineMath math="S = 14/64 = 0.21875" /> となる。代表点の選び方でリーマン和の値は変わる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">リーマン和を、図形の面積の言葉で見直しておきます。</p>

            <ContentBox type="remark" title="リーマン和の幾何学的な意味">
                <p>
                    関数の値 <InlineMath math="f(\xi_i)" /> が長方形の「高さ」、<InlineMath math="\Delta x_i" /> が長方形の「幅」を表します。
                    <InlineMath math="f \geq 0" /> のとき、リーマン和は、曲線 <InlineMath math="y = f(x)" /> と <InlineMath math="x" /> 軸の間の面積を近似した値です。
                    上の例の真の面積は、次節以降で計算するように <InlineMath math="1/3 \approx 0.333" /> であり、2つのリーマン和の間にあります。
                </p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>リーマン和。区間 <InlineMath math="[a, b]" /> を <InlineMath math="n" /> 等分し、各小区間の左端での値を高さとする長方形の面積を足す。分割を細かくすると、曲線の下の面積に近づく。</>}>
                <Fig3_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 定積分の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">定積分の定義（リーマン積分）</h2>

            <p className="leading-relaxed">分割を細かくしていくと、長方形の面積の和は、ある一定の値に近づくと期待されます。分割の最大幅を限りなく <InlineMath math="0" /> に近づけたとき、分割の仕方や代表点の選び方によらず、和が同じ値に収束するならば、その値を定積分と定めます。</p>

            <ContentBox type="definition" title="Definition 3.2-3 （リーマン積分）">
                <p>
                    分割の大きさ <InlineMath math="|\Delta|" /> を限りなく <InlineMath math="0" /> に近づけるとき、
                    分割の仕方と代表点 <InlineMath math="\xi_i" /> の選び方によらずリーマン和 <InlineMath math="S" /> が一定の実数 <InlineMath math="I" /> に限りなく近づくならば、
                    <InlineMath math="f(x)" /> は区間 <InlineMath math="[a, b]" /> 上で<strong>積分可能 (Integrable)</strong> であるという。
                </p>
                <p>
                    この極限値 <InlineMath math="I" /> を関数の<strong>定積分 (Definite Integral)</strong> と呼び、記号
                </p>
                <BlockMath math="\int_a^b f(x) \, dx = \lim_{|\Delta| \to 0} \sum_{i=1}^n f(\xi_i) \Delta x_i" />
                <p>
                    で表す。<InlineMath math="a" /> を<strong>下端</strong>、<InlineMath math="b" /> を<strong>上端</strong>という。
                </p>
            </ContentBox>

            <p className="leading-relaxed">どのような関数が積分可能かを、定義から直接確かめるのは大変です。この科目で扱う関数については、次の定理が保証を与えます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 （連続関数の積分可能性）">
                <p>
                    閉区間 <InlineMath math="[a, b]" /> で連続な関数は、<InlineMath math="[a, b]" /> 上で積分可能である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    閉区間上の連続関数は、次の性質（一様連続性）をもつことが知られている：どんなに小さい正の数 <InlineMath math="\varepsilon" /> に対しても、<InlineMath math="|x - y|" /> が十分小さければ、区間内のどの2点 <InlineMath math="x, y" /> でも <InlineMath math="|f(x) - f(y)| < \varepsilon" /> となる。
                    この性質の証明には実数の完備性が必要なので、実解析で扱う。
                </p>
                <p>
                    これを認めると、<InlineMath math="|\Delta|" /> が十分小さい分割では、各小区間での <InlineMath math="f" /> の最大値と最小値の差（Theorem 1.4-1 により存在する）が <InlineMath math="\varepsilon" /> 未満になる。
                    各小区間で最大値を高さにした和 <InlineMath math="U" /> と最小値を高さにした和 <InlineMath math="L" /> の差は <InlineMath math="\varepsilon(b - a)" /> 未満であり、どのリーマン和も <InlineMath math="L" /> と <InlineMath math="U" /> の間にある。
                    異なる2つの分割は、分点を合わせた共通の細分と比べることができ、細分すると <InlineMath math="L" /> は増え <InlineMath math="U" /> は減るので、どの2つの分割の <InlineMath math="L" /> と <InlineMath math="U" /> も、同じ順序で挟み合う。したがって、分割を細かくするとこの差がいくらでも小さくなり、リーマン和は互いにいくらでも近づく。そのような数の列が実数の中でただ1つの値に収束すること（実数の完備性）から、どの分割と代表点のリーマン和も同じ値に近づく。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">連続関数なら積分可能とわかっているので、特定の分割と代表点の列でリーマン和の極限を計算すれば、それが定積分の値です。簡単な例で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-3 （定義による定積分の計算）">
                <p>
                    <InlineMath math="\displaystyle \int_0^1 x \, dx" /> を、<InlineMath math="[0, 1]" /> の <InlineMath math="n" /> 等分と右端の代表点 <InlineMath math="\xi_i = i/n" /> で計算する。
                    <InlineMath math="1 + 2 + \cdots + n = n(n+1)/2" /> より
                </p>
                <BlockMath math="\sum_{i=1}^n \frac{i}{n} \cdot \frac{1}{n} = \frac{n(n+1)}{2n^2} = \frac{1}{2}\left(1 + \frac{1}{n}\right)" />
                <p>
                    であり、<InlineMath math="n \to \infty" />（このとき <InlineMath math="|\Delta| = 1/n \to 0" />）で <InlineMath math="1/2" /> に近づく。よって <InlineMath math="\displaystyle \int_0^1 x \, dx = \frac{1}{2}" /> である。これは底辺 <InlineMath math="1" />、高さ <InlineMath math="1" /> の直角三角形の面積に等しい。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 定積分の性質
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">定積分の性質</h2>

            <p className="leading-relaxed">
                定積分はリーマン和（<InlineMath math="\Sigma" /> で書かれる和）の極限として定義されているので、和がもつよい性質（線形性や不等式の保存など）を、そのまま引き継ぎます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 （定積分の線形性）">
                <p>関数 <InlineMath math="f(x), g(x)" /> が <InlineMath math="[a, b]" /> 上で積分可能で、<InlineMath math="k" /> が定数のとき、<InlineMath math="kf" /> と <InlineMath math="f \pm g" /> も積分可能で、次が成り立つ。</p>
                <BlockMath math="
                    \begin{aligned}
                    &\int_a^b k f(x) \, dx = k \int_a^b f(x) \, dx, \\
                    &\int_a^b \{f(x) \pm g(x)\} \, dx \\
                    &\quad = \int_a^b f(x) \, dx \pm \int_a^b g(x) \, dx
                    \end{aligned}
                " />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    同じ分割と代表点に対するリーマン和について、次が成り立つ。
                </p>
                <BlockMath math="\begin{aligned} \sum_{i=1}^n \{f(\xi_i) + g(\xi_i)\} \Delta x_i &= \sum_{i=1}^n f(\xi_i) \Delta x_i \\ &\quad + \sum_{i=1}^n g(\xi_i) \Delta x_i \end{aligned}" />
                <p>右辺の2つの和はそれぞれ <InlineMath math="\displaystyle \int_a^b f(x)\,dx" />、<InlineMath math="\displaystyle \int_a^b g(x)\,dx" /> に近づくので、左辺も分割や代表点によらずその和に近づく。差と定数倍も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、関数の大小関係が定積分にどう反映されるかを見ます。各点で値が大きい関数は、長方形の高さも大きいので、定積分も大きくなります。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 （積分の大小比較）">
                <p>
                    区間 <InlineMath math="[a, b]" /> 上で常に <InlineMath math="f(x) \ge 0" /> ならば、
                </p>
                <BlockMath math="\int_a^b f(x) \, dx \ge 0" />
                <p>
                    より一般に、区間 <InlineMath math="[a, b]" /> 上で常に <InlineMath math="f(x) \ge g(x)" /> ならば、
                </p>
                <BlockMath math="\int_a^b f(x) \, dx \ge \int_a^b g(x) \, dx" />
                <p>ここで <InlineMath math="a < b" /> とし、<InlineMath math="f, g" /> は積分可能とする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f \geq 0" /> なら、どのリーマン和も <InlineMath math="f(\xi_i) \geq 0" />、<InlineMath math="\Delta x_i > 0" /> より <InlineMath math="0" /> 以上である。<InlineMath math="0" /> 以上の数の極限は <InlineMath math="0" /> 以上なので、定積分も <InlineMath math="0" /> 以上である。
                    一般の場合は、<InlineMath math="f - g \geq 0" /> にこれを使い、線形性（Proposition 3.2-1）を用いればよい。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでは <InlineMath math="a < b" /> の場合を考えてきました。区間を分けたりつなげたりする計算を、点の大小の順序によらず行えるように、上端と下端の大小が逆の場合や等しい場合にも定積分を定めておきます。</p>

            <ContentBox type="definition" title="Definition 3.2-4 （上端が下端以下の定積分）">
                <p><InlineMath math="a < b" /> のとき、次のように定める。</p>
                <BlockMath math="
                    \begin{aligned}
                    \int_a^a f(x) \, dx &= 0, \\
                    \int_b^a f(x) \, dx &= - \int_a^b f(x) \, dx
                    \end{aligned}
                " />
                <p>幅が <InlineMath math="0" /> の区間での積分は <InlineMath math="0" /> とし、区間の向きを逆にすると符号が反転すると考える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 （向きを逆にした定積分）">
                <p>
                    <InlineMath math="\displaystyle \int_0^1 x \, dx = \frac{1}{2}" /> なので、<InlineMath math="\displaystyle \int_1^0 x \, dx = -\frac{1}{2}" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この約束のもとで、積分区間を途中の点で分けたりつなげたりできます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-3 （積分の加法性・区間の分割）">
                <p>
                    <InlineMath math="f" /> が <InlineMath math="a, b, c" /> を含む閉区間で連続ならば、3点の大小によらず次が成り立つ。
                </p>
                <BlockMath math="\int_a^c f(x) \, dx + \int_c^b f(x) \, dx = \int_a^b f(x) \, dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    まず <InlineMath math="a < c < b" /> の場合を示す。<InlineMath math="f" /> は連続なので、3つの区間すべてで積分可能である。
                    <InlineMath math="[a, b]" /> の分割として、点 <InlineMath math="c" /> を分点に含むものだけを考える。このようなリーマン和は、<InlineMath math="[a, c]" /> の部分の和と <InlineMath math="[c, b]" /> の部分の和に分かれ、それぞれのリーマン和になっている。
                    分割を細かくする極限をとれば、主張の式を得る。
                </p>
                <p>
                    3点の大小が他の順序の場合や、2点が一致する場合は、上の場合と Definition による約束から従う。例えば <InlineMath math="a < b < c" /> なら、上の場合から <InlineMath math="\displaystyle \int_a^b + \int_b^c = \int_a^c" /> であり、<InlineMath math="\displaystyle \int_c^b = -\int_b^c" /> を使って移項すれば主張の式になる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定積分の値は、面積と同じものとは限りません。符号の扱いに注意しておきます。</p>

            <ContentBox type="remark" title="定積分と面積の違い">
                <p>
                    リーマン和では、<InlineMath math="f(\xi_i) < 0" /> の長方形は負の量として数えられます。そのため、<InlineMath math="f" /> が <InlineMath math="x" /> 軸より下にある部分では、定積分は面積に負号を付けたものになります。
                    例えば <InlineMath math="\displaystyle \int_{-1}^{1} x \, dx = 0" /> ですが、グラフと <InlineMath math="x" /> 軸の間の部分の面積の合計は <InlineMath math="1" /> です。面積を求めるには、§3.6 で見るように絶対値をとって積分します。
                </p>
            </ContentBox>

            <p className="leading-relaxed">なお、定義から直接に和の極限を計算するのは、簡単な関数でも手間がかかります。次の節では、この困難を解消する定理を学びます。この節の内容を整理しておきます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>区間を分割し、各小区間の代表点での値を高さとする長方形の面積の和がリーマン和である（Definition 3.2-2）。</li>
                    <li>分割を限りなく細かくしたとき、リーマン和が分割や代表点によらず近づく値が定積分である（Definition 3.2-3）。</li>
                    <li>閉区間上の連続関数は積分可能である。</li>
                    <li>定積分は線形性、大小関係の保存、区間についての加法性をもつ（Proposition 3.2-1〜3.2-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
