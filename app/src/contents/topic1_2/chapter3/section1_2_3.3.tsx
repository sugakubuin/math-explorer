import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function FundamentalTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で学んだ通り、<strong>定積分</strong>は「面積の計算（極限）」として定義され、<strong>不定積分</strong>は「微分の逆演算」として定義されました。
                一見全く関係のなさそうなこの2つを劇的に結びつけるのが、<strong>微分積分学の基本定理 (Fundamental Theorem of Calculus)</strong> です。
                この定理により、複雑な極限計算をせずに、原始関数を求めるだけで定積分（面積）を計算できるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 第1基本定理
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">微積分の第1基本定理</h2>

            <p>
                定積分を使って「上限 <InlineMath math="x" /> を変数とする関数（積分関数）」を作ると、それを微分したものは元の関数に戻る、という定理です。
                これは「微分と積分は互いに逆の操作である」ことを直接的に述べています。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 （微積分の第1基本定理）">
                <p>
                    関数 <InlineMath math="f(t)" /> が閉区間 <InlineMath math="[a, b]" /> で連続であるとき、関数 <InlineMath math="S(x)" /> を次のように定義する：
                </p>
                <BlockMath math="S(x) = \int_a^x f(t) \, dt \quad (a \le x \le b)" />
                <p>
                    このとき、<InlineMath math="S(x)" /> は開区間 <InlineMath math="(a, b)" /> で微分可能であり、その導関数は <InlineMath math="f(x)" /> に一致する。
                </p>
                <BlockMath math="\frac{d}{dx} \left( \int_a^x f(t) \, dt \right) = f(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="a < x < b" /> とし、<InlineMath math="x + h" /> も <InlineMath math="[a, b]" /> に入る <InlineMath math="h \neq 0" /> を考える。積分の加法性（Proposition 3.2-3）より
                </p>
                <BlockMath math="S(x+h) - S(x) = \int_x^{x+h} f(t) \, dt" />
                <p>
                    である。まず <InlineMath math="h > 0" /> とする。<InlineMath math="f" /> は閉区間 <InlineMath math="[x, x+h]" /> で連続なので、そこで最小値 <InlineMath math="m_h" /> と最大値 <InlineMath math="M_h" /> をとる（Theorem 1.4-1）。
                    <InlineMath math="m_h \leq f(t) \leq M_h" /> を積分すると、Proposition 3.2-2 より
                </p>
                <BlockMath math="m_h h \leq \int_x^{x+h} f(t) \, dt \leq M_h h" />
                <p>
                    となり、<InlineMath math="h" /> で割って
                </p>
                <BlockMath math="m_h \leq \frac{S(x+h) - S(x)}{h} \leq M_h" />
                <p>
                    を得る。<InlineMath math="m_h, M_h" /> は <InlineMath math="[x, x+h]" /> の点での <InlineMath math="f" /> の値なので、<InlineMath math="h \to +0" /> のとき、<InlineMath math="f" /> の連続性によりともに <InlineMath math="f(x)" /> に近づく。はさみうちの原理（Theorem 1.2-1）より、差分商も <InlineMath math="f(x)" /> に近づく。
                </p>
                <p>
                    <InlineMath math="h < 0" /> のときは、<InlineMath math="\displaystyle \int_x^{x+h} f(t)\,dt = -\int_{x+h}^{x} f(t)\,dt" /> として区間 <InlineMath math="[x+h, x]" /> で同じ議論をすれば、同じ不等式が成り立つ。
                    よって <InlineMath math="h \to 0" /> の両側から差分商が <InlineMath math="f(x)" /> に近づき、<InlineMath math="S'(x) = f(x)" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>面積関数 <InlineMath math="\displaystyle S(x) = \int_a^x f(t)\,dt" />。<InlineMath math="x" /> を <InlineMath math="h" /> だけ動かすと、面積は、高さ <InlineMath math="f(x)" />、幅 <InlineMath math="h" /> の長方形の分だけ増える。</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">面積を表す関数の変化率が、なぜ元の関数の値になるのかは、図で考えると明快です。右端を <InlineMath math="h" /> だけ動かすと、面積は、幅 <InlineMath math="h" /> で高さがほぼ <InlineMath math="f(x)" /> の細い帯の分だけ増えます。増加分を <InlineMath math="h" /> で割れば、帯の高さが残ります。上の証明の <InlineMath math="m_h" /> と <InlineMath math="M_h" /> は、この帯を下と上から長方形ではさんだものです。</p>

            <p className="leading-relaxed">第1基本定理は、原始関数を具体的に書けない関数にも使えます。</p>

            <ContentBox type="example" title="Example 3.3-1 （積分で定義された関数の微分）">
                <p>
                    <InlineMath math="\displaystyle G(x) = \int_0^x \cos(t^2) \, dt" /> とおく。<InlineMath math="\cos(t^2)" /> の原始関数は、これまでに学んだ関数の組み合わせでは書けないが、Theorem 3.3-1 により
                </p>
                <BlockMath math="G'(x) = \cos(x^2)" />
                <p>
                    である。<InlineMath math="|x| < \sqrt{\pi/2}" /> では <InlineMath math="G'(x) = \cos(x^2) > 0" /> なので、Proposition 2.7-1 より、この範囲で <InlineMath math="G" /> は増加している。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 第2基本定理
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">微積分の第2基本定理</h2>

            <p>
                第1基本定理から直ちに導かれる、実際の定積分の計算で常時用いられる定理です。
                「定積分を求めるには、被積分関数の原始関数を見つけ、区間の端点の値を代入して引けばよい」と主張します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-2 （微積分の第2基本定理）">
                <p>
                    <InlineMath math="f(x)" /> を <InlineMath math="[a, b]" /> で連続な関数とし、<InlineMath math="F(x)" /> を <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で <InlineMath math="F'(x) = f(x)" /> をみたす関数（<InlineMath math="f" /> の原始関数）とする。原始関数はどれを選んでもよい。このとき、次が成り立つ。
                </p>
                <BlockMath math="\int_a^b f(x) \, dx = F(b) - F(a)" />
                <p className="mt-2">
                    右辺の差 <InlineMath math="F(b) - F(a)" /> を <InlineMath math="\left[ F(x) \right]_a^b" /> と書く。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="\displaystyle S(x) = \int_a^x f(t)\,dt" /> とおく。第1基本定理より、<InlineMath math="(a, b)" /> で <InlineMath math="(S - F)' = f - f = 0" /> なので、原始関数の一意性（§3.1）により、<InlineMath math="(a, b)" /> で <InlineMath math="S(x) = F(x) + C" />（<InlineMath math="C" /> は定数）となる。
                </p>
                <p>
                    <InlineMath math="S" /> は <InlineMath math="[a, b]" /> で連続である。実際、<InlineMath math="|f| \leq M" />（Theorem 1.4-1）とすると、Proposition 3.2-2 より <InlineMath math="|S(y) - S(x)| \leq M|y - x|" /> となる。
                    <InlineMath math="F" /> も連続なので、<InlineMath math="x \to a + 0" />、<InlineMath math="x \to b - 0" /> として、等式 <InlineMath math="S(x) = F(x) + C" /> は端点 <InlineMath math="a, b" /> でも成り立つ。
                </p>
                <p>
                    <InlineMath math="x = a" /> を代入すると <InlineMath math="\displaystyle S(a) = \int_a^a f(t)\,dt = 0" /> なので
                </p>
                <BlockMath math="0 = F(a) + C, \quad C = -F(a)" />
                <p>
                    であり、<InlineMath math="S(x) = F(x) - F(a)" /> となる。<InlineMath math="x = b" /> を代入すれば
                </p>
                <BlockMath math="S(b) = \int_a^b f(t) \, dt = F(b) - F(a)" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理が働くためには、原始関数が1つあれば十分です。どの原始関数を選んでも、定数の差は、端点の値を引き算するときに打ち消し合います。そのため、定積分の計算では、積分定数を書く必要がありません。</p>

            <ContentBox type="example" title="Example 3.3-2 （定積分の計算）">
                <p>
                    次の定積分を計算せよ。
                </p>
                <BlockMath math="\int_1^3 x^2 \, dx" />
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    被積分関数 <InlineMath math="f(x) = x^2" /> の原始関数の1つは <InlineMath math="F(x) = \frac{x^3}{3}" /> である。
                    微積分の第2基本定理より、積分定数 <InlineMath math="C" /> を付けずに差をとればよい：
                </p>
                <BlockMath math="\begin{aligned} \int_1^3 x^2 \, dx &= \left[ \frac{x^3}{3} \right]_1^3 \\ &= \frac{3^3}{3} - \frac{1^3}{3} \\ &= 9 - \frac{1}{3} = \frac{26}{3} \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">リーマン和の定義に戻って同じ値を計算するには、分割の和を求めてから極限をとる必要があります。それに比べて、原始関数を使う方法は、端点の値を2つ代入するだけです。ただし、原始関数が、知っている関数の組み合わせで書けない場合もあります。</p>

            <ContentBox type="remark" title="原始関数が具体的に書けない関数">
                <p>
                    連続関数には必ず原始関数があります（Theorem 3.3-1 の <InlineMath math="S(x)" /> がその1つです）。しかし、それが多項式・指数関数・対数関数・三角関数などの組み合わせで書けるとは限りません。
                    例えば <InlineMath math="e^{-x^2}" />、<InlineMath math="e^{x^2}" /> や <InlineMath math="\cos(x^2)" />、<InlineMath math="\dfrac{\sin x}{x}" /> の原始関数は、そのような式では書けないことが知られています。
                    このような関数の定積分は、第2基本定理では計算できず、リーマン和による近似や、第4章で学ぶテイラー展開などを使って数値的に求めます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>第1基本定理：</strong> <InlineMath math="\displaystyle \frac{d}{dx} \int_a^x f(t)\,dt = f(x)" />。微分と積分が逆演算の関係であることを示す（Theorem 3.3-1）。</li>
                    <li><strong>第2基本定理：</strong> <InlineMath math="\displaystyle \int_a^b f(x)\,dx = F(b) - F(a)" />。和の極限（リーマン和）を用いず、原始関数を見つけることで定積分を計算できる（Theorem 3.3-2）。</li>
                    <li>これにより積分の計算問題は、「ある関数を微分したら被積分関数になるような、元の関数を見つけるパズル」に帰着される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
