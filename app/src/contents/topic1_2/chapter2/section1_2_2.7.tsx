import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig2_7_1, Fig2_7_2, Fig2_7_3 } from '../figures/Figures';

export default function DerivativeApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                導関数の最も重要な応用の一つは、<strong>関数のグラフの概形を描くこと</strong>です。
                導関数の符号から関数の「増減（増加・減少）」が分かり、第2次導関数の符号から「凹凸（曲がり具合）」が分かります。
                これらの情報をまとめることで、複雑な関数の全体像を捉えることができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 平均値の定理
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">平均値の定理</h2>

            <p>
                微分学における最も重要で根幹をなす定理です。「関数の平均変化率（割線の傾き）と一致する瞬間変化率（接線の傾き）を持つ点が、区間のどこかに必ず存在する」ことを保証します。
            </p>

            <p className="leading-relaxed">平均値の定理を示す準備として、まず特別な場合を考えます。区間の両端で同じ高さにある滑らかな曲線は、途中で上がれば下がり、下がれば上がらなければなりません。折り返す場所では、接線が水平になるはずです。</p>

            <ContentBox type="theorem" title="Theorem 2.7-1 （ロルの定理 / Rolle's Theorem）">
                <p>
                    関数 <InlineMath math="f(x)" /> が閉区間 <InlineMath math="[a, b]" /> で連続、開区間 <InlineMath math="(a, b)" /> で微分可能であり、
                    さらに <InlineMath math="f(a) = f(b)" /> であるとする。
                    このとき、次を満たす実数 <InlineMath math="c" />（<InlineMath math="a < c < b" />）が少なくとも1つ存在する。
                </p>
                <BlockMath math="f'(c) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    最大値・最小値の定理（Theorem 1.4-1）により、<InlineMath math="f" /> は <InlineMath math="[a, b]" /> で最大値と最小値をとる。
                    <InlineMath math="f" /> が定数関数なら、すべての点で <InlineMath math="f'(x) = 0" /> なので主張は成り立つ。
                </p>
                <p>
                    定数関数でなければ、最大値と最小値の少なくとも一方は <InlineMath math="f(a) = f(b)" /> と異なるので、端点ではなく内部の点 <InlineMath math="c \in (a, b)" /> でとられる。
                    最大値の場合を考える（最小値も同様）。<InlineMath math="c + h \in [a, b]" /> となる <InlineMath math="h" /> では <InlineMath math="f(c+h) - f(c) \le 0" /> なので、差分商は
                </p>
                <BlockMath math="
                    \frac{f(c+h) - f(c)}{h}
                    \begin{cases}
                    \le 0 & (h > 0) \\
                    \ge 0 & (h < 0)
                    \end{cases}
                " />
                <p>
                    を満たす。<InlineMath math="h \to 0+" /> と <InlineMath math="h \to 0-" /> の極限はどちらも <InlineMath math="f'(c)" /> なので、<InlineMath math="f'(c) \le 0" /> かつ <InlineMath math="f'(c) \ge 0" />、すなわち <InlineMath math="f'(c) = 0" /> である。
                    ここで、常に <InlineMath math="0" /> 以下（以上）の値の極限は <InlineMath math="0" /> 以下（以上）であることを使った。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.7-1" caption={<>ロルの定理。両端の値が等しければ、接線が <InlineMath math="x" /> 軸に平行になる点 <InlineMath math="c" /> がある。</>}>
                <Fig2_7_1 />
            </Figure>

            <p className="leading-relaxed">次に、ロルの定理の条件 <InlineMath math="f(a) = f(b)" /> を外し、両端の値が等しいとは限らない場合へ一般化します。</p>

            <ContentBox type="theorem" title="Theorem 2.7-2 （平均値の定理 / Mean Value Theorem）">
                <p>
                    関数 <InlineMath math="f(x)" /> が閉区間 <InlineMath math="[a, b]" /> で連続、開区間 <InlineMath math="(a, b)" /> で微分可能であるとき、
                    次を満たす実数 <InlineMath math="c" />（<InlineMath math="a < c < b" />）が少なくとも1つ存在する。
                </p>
                <BlockMath math="\frac{f(b) - f(a)}{b - a} = f'(c)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    両端点 <InlineMath math="(a, f(a))" /> と <InlineMath math="(b, f(b))" /> を結ぶ直線を <InlineMath math="y = g(x)" /> とする。
                </p>
                <BlockMath math="g(x) = f(a) + \frac{f(b) - f(a)}{b - a} (x - a)" />
                <p>
                    関数 <InlineMath math="h(x) = f(x) - g(x)" />（元の関数と直線の差）は <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能であり、
                    <InlineMath math="h(a) = 0" />、<InlineMath math="h(b) = 0" /> である。ロルの定理より、ある <InlineMath math="c \in (a, b)" /> で <InlineMath math="h'(c) = 0" /> となる。
                    <InlineMath math="h'(x) = f'(x) - \dfrac{f(b) - f(a)}{b - a}" /> なので、これは主張の式にほかならない。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.7-2" caption={<>平均値の定理。両端を結ぶ弦と平行な接線を引ける点 <InlineMath math="c" /> がある。</>}>
                <Fig2_7_2 />
            </Figure>

            <p className="leading-relaxed">平均値の定理の意義を、次の備考で確認します。</p>

            <ContentBox type="remark" title="平均値の定理の意義">
                <p>
                    平均値の定理により、区間全体での関数の「変化量」<InlineMath math="f(b) - f(a)" /> を、ある1点での微分係数と区間の幅の積 <InlineMath math="f'(c)(b - a)" /> で表せます。
                    点 <InlineMath math="c" /> の位置は分かりませんが、<InlineMath math="f'" /> の符号や大きさが区間全体でわかっていれば、それだけで変化量を評価できます。
                    次の単調性の判定は、その代表的な応用です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 関数の単調性と極値
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">関数の単調性と極値</h2>

            <p>
                導関数の符号は関数の増減と直結しています。
            </p>

            <p className="leading-relaxed">次の命題は、平均値の定理の代表的な応用です。区間内の2点をとると、その間の変化量は、ある点での導関数の値と幅の積で表されます。導関数の符号が一定であれば、変化量の符号も決まるわけです。</p>

            <ContentBox type="proposition" title="Proposition 2.7-1 （導関数の符号と単調性）">
                <p>
                    関数 <InlineMath math="f(x)" /> が区間 <InlineMath math="I" /> で微分可能であるとする。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="I" /> で常に <InlineMath math="f'(x) > 0" /> ならば、<InlineMath math="f(x)" /> は <InlineMath math="I" /> で<strong>狭義単調増加</strong>する（<InlineMath math="x_1 < x_2" /> ならば <InlineMath math="f(x_1) < f(x_2)" />）。</li>
                    <li><InlineMath math="I" /> で常に <InlineMath math="f'(x) < 0" /> ならば、<InlineMath math="f(x)" /> は <InlineMath math="I" /> で<strong>狭義単調減少</strong>する（<InlineMath math="x_1 < x_2" /> ならば <InlineMath math="f(x_1) > f(x_2)" />）。</li>
                    <li><InlineMath math="I" /> で常に <InlineMath math="f'(x) = 0" /> ならば、<InlineMath math="f(x)" /> は <InlineMath math="I" /> で<strong>定数</strong>である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="x_1 < x_2" /> を <InlineMath math="I" /> の2点とする。<InlineMath math="f" /> は <InlineMath math="[x_1, x_2]" /> で微分可能なので連続でもあり（Theorem 2.1-1）、平均値の定理より
                </p>
                <BlockMath math="f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1)" />
                <p>
                    となる <InlineMath math="c \in (x_1, x_2)" /> がある。<InlineMath math="x_2 - x_1 > 0" /> なので、左辺の符号は <InlineMath math="f'(c)" /> の符号と一致する。
                    <InlineMath math="f' > 0" /> なら <InlineMath math="f(x_1) < f(x_2)" />、<InlineMath math="f' < 0" /> なら <InlineMath math="f(x_1) > f(x_2)" />、<InlineMath math="f' = 0" /> なら <InlineMath math="f(x_1) = f(x_2)" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">増加から減少へ、あるいは減少から増加へ切り替わる点では、関数の値がその付近で一番大きく、あるいは一番小さくなります。このような点に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 2.7-1 （極値：Local Extrema）">
                <p>
                    関数 <InlineMath math="f(x)" /> と点 <InlineMath math="c" /> について、<InlineMath math="c" /> を含む十分小さい開区間をとると、その中の <InlineMath math="x \neq c" /> で常に
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="f(x) < f(c)" /> となるとき、<InlineMath math="f" /> は <InlineMath math="x = c" /> で<strong>極大</strong>になるといい、<InlineMath math="f(c)" /> を<strong>極大値</strong>（local maximum）という。</li>
                    <li><InlineMath math="f(x) > f(c)" /> となるとき、<InlineMath math="f" /> は <InlineMath math="x = c" /> で<strong>極小</strong>になるといい、<InlineMath math="f(c)" /> を<strong>極小値</strong>（local minimum）という。</li>
                </ul>
                <p className="mt-2">
                    極大値と極小値を合わせて<strong>極値</strong>という。不等号に等号を含めて定義する流儀もある。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.7-1 （極値の例）">
                <p>
                    <InlineMath math="f(x) = x^2" /> は、<InlineMath math="x \neq 0" /> で <InlineMath math="f(x) > 0 = f(0)" /> なので、<InlineMath math="x = 0" /> で極小値 <InlineMath math="0" /> をとる。
                    <InlineMath math="g(x) = 3 - (x-1)^2" /> は、<InlineMath math="x \neq 1" /> で <InlineMath math="g(x) < 3" /> なので、<InlineMath math="x = 1" /> で極大値 <InlineMath math="3" /> をとる。
                    一方、<InlineMath math="h(x) = x^3" /> は <InlineMath math="0" /> のどんな近くにも <InlineMath math="h(x) > 0" /> となる点と <InlineMath math="h(x) < 0" /> となる点があるので、<InlineMath math="x = 0" /> で極値をとらない。
                </p>
            </ContentBox>

            <p className="leading-relaxed">極値は、グラフの山の頂上や谷の底にあたります。区間全体での最大値や最小値とは限らず、「その点の近くだけで見て」一番大きい、または小さい値です。滑らかな関数では、そのような点で接線は水平になります。</p>

            <ContentBox type="theorem" title="Theorem 2.7-3 （極値の第1次判定条件）">
                <p>
                    関数 <InlineMath math="f(x)" /> が <InlineMath math="x = c" /> で極値をとり、<InlineMath math="x = c" /> で微分可能ならば、次が成り立つ。
                </p>
                <BlockMath math="f'(c) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    極大の場合を示す（極小も同様）。極大の定義より、十分小さな <InlineMath math="h \neq 0" /> に対して <InlineMath math="f(c+h) - f(c) < 0" /> である。
                    したがって差分商は、<InlineMath math="h > 0" /> では負、<InlineMath math="h < 0" /> では正である。
                    右側極限と左側極限をとると <InlineMath math="f'(c) \le 0" /> かつ <InlineMath math="f'(c) \ge 0" /> となり（Theorem 2.7-1 の証明と同じ議論）、<InlineMath math="f'(c) = 0" /> を得る。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、極値をとる点の候補を絞るための必要条件です。候補が本当に極値かどうかは、前後の増減で判定します。</p>

            <ContentBox type="remark" title={<span><InlineMath math="f'(c) = 0" /> は極値の十分条件ではない</span>}>
                <p>
                    Theorem 2.7-3 の逆は成り立ちません。<InlineMath math="f(x) = x^3" /> は <InlineMath math="f'(0) = 0" /> ですが、上の例で見たように <InlineMath math="x = 0" /> で極値をとりません。
                    また、<InlineMath math="f(x) = |x|" /> は <InlineMath math="x = 0" /> で極小値をとりますが、そこで微分可能ではないので、定理の仮定を満たしません。極値の候補には、微分可能でない点も含めて考える必要があります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">導関数の符号が前後で入れ替われば、Proposition 2.7-1 によって極値であることが確かめられます。</p>

            <ContentBox type="corollary" title="Corollary 2.7-1 （導関数の符号変化による極値の判定）">
                <p>
                    関数 <InlineMath math="f(x)" /> が <InlineMath math="x = c" /> で連続で、<InlineMath math="c" /> の近くの <InlineMath math="x \neq c" /> で微分可能であるとする。
                    <InlineMath math="c" /> の左側の近くで <InlineMath math="f'(x) > 0" />、右側の近くで <InlineMath math="f'(x) < 0" /> ならば、<InlineMath math="f" /> は <InlineMath math="x = c" /> で極大になる。
                    符号が逆（左で負、右で正）ならば極小になる。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    極大の場合を示す。<InlineMath math="c" /> の左側の近くの <InlineMath math="x < c" /> をとる。<InlineMath math="[x, c]" /> で平均値の定理を使うと、<InlineMath math="f(c) - f(x) = f'(\xi)(c - x)" />（<InlineMath math="x < \xi < c" />）であり、<InlineMath math="f'(\xi) > 0" /> なので <InlineMath math="f(x) < f(c)" /> である。
                    右側の <InlineMath math="x > c" /> でも同様に <InlineMath math="f(x) - f(c) = f'(\xi)(x - c) < 0" /> となる。よって <InlineMath math="c" /> の近くの <InlineMath math="x \neq c" /> で <InlineMath math="f(x) < f(c)" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 凹凸と変曲点
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">凹凸と変曲点</h2>

            <p>
                第2次導関数 <InlineMath math="f''(x)" /> の符号を調べることで、曲線の「曲がり方」が分かります。まず、曲がり方を言葉で定義します。
            </p>

            <ContentBox type="definition" title="Definition 2.7-2 （上に凸・下に凸、変曲点）">
                <p>関数 <InlineMath math="f" /> を区間 <InlineMath math="I" /> 上で考える。</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>
                        <InlineMath math="I" /> の任意の2点 <InlineMath math="x_1 < x_2" /> と <InlineMath math="0 < t < 1" /> に対して
                        <BlockMath math="f\bigl((1-t)x_1 + t x_2\bigr) < (1-t) f(x_1) + t f(x_2)" />
                        が成り立つとき、<InlineMath math="f" /> は <InlineMath math="I" /> で<strong>下に凸</strong>であるという。グラフ上の2点を結ぶ線分が、その間で曲線より上にある状態である。
                    </li>
                    <li>
                        不等号の向きが逆のとき、<InlineMath math="f" /> は <InlineMath math="I" /> で<strong>上に凸</strong>であるという。
                    </li>
                    <li>
                        グラフ上の点 <InlineMath math="(c, f(c))" /> の左右で凹凸が入れ替わる（一方で上に凸、他方で下に凸になる）とき、この点を<strong>変曲点</strong>という。
                    </li>
                </ul>
                <p className="mt-2">不等号に等号を含めて定義する流儀もある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.7-2 （下に凸な関数）">
                <p>
                    <InlineMath math="f(x) = x^2" /> は実数全体で下に凸である。実際、<InlineMath math="x = (1-t)x_1 + t x_2" /> とおいて展開すると
                </p>
                <BlockMath math="
                    \begin{aligned}
                    &(1-t)x_1^2 + t x_2^2 - x^2 \\
                    &= t(1-t)(x_1 - x_2)^2 > 0
                    \end{aligned}
                " />
                <p>
                    となる。同じ計算から <InlineMath math="-x^2" /> は上に凸である。また <InlineMath math="x^3" /> は <InlineMath math="x < 0" /> で上に凸、<InlineMath math="x > 0" /> で下に凸であり、原点は変曲点である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">定義を毎回確かめるのは大変です。第2次導関数の符号を見れば、凹凸を簡単に判定できます。</p>

            <ContentBox type="proposition" title="Proposition 2.7-2 （第2次導関数と凹凸）">
                <p>関数 <InlineMath math="f" /> が区間 <InlineMath math="I" /> で2回微分可能であるとする。</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li><InlineMath math="I" /> で常に <InlineMath math="f''(x) > 0" /> ならば、<InlineMath math="f" /> は <InlineMath math="I" /> で<strong>下に凸</strong>である。</li>
                    <li><InlineMath math="I" /> で常に <InlineMath math="f''(x) < 0" /> ならば、<InlineMath math="f" /> は <InlineMath math="I" /> で<strong>上に凸</strong>である。</li>
                    <li><InlineMath math="x = c" /> の前後で <InlineMath math="f''(x)" /> の符号が変われば、点 <InlineMath math="(c, f(c))" /> は<strong>変曲点</strong>である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f'' > 0" /> とする。Proposition 2.7-1 を <InlineMath math="f'" /> に使うと、<InlineMath math="f'" /> は狭義単調増加である。
                    <InlineMath math="x_1 < x_2" />、<InlineMath math="0 < t < 1" /> とし、<InlineMath math="x = (1-t)x_1 + t x_2" /> とおくと <InlineMath math="x_1 < x < x_2" /> である。
                    <InlineMath math="[x_1, x]" /> と <InlineMath math="[x, x_2]" /> で平均値の定理を使うと、<InlineMath math="x_1 < c_1 < x < c_2 < x_2" /> となる <InlineMath math="c_1, c_2" /> があって
                </p>
                <BlockMath math="\frac{f(x) - f(x_1)}{x - x_1} = f'(c_1) < f'(c_2) = \frac{f(x_2) - f(x)}{x_2 - x}" />
                <p>
                    である。<InlineMath math="x - x_1 = t(x_2 - x_1)" />、<InlineMath math="x_2 - x = (1-t)(x_2 - x_1)" /> を代入して分母を払うと <InlineMath math="(1-t)\bigl(f(x) - f(x_1)\bigr) < t\bigl(f(x_2) - f(x)\bigr)" />、すなわち
                    <InlineMath math="f(x) < (1-t)f(x_1) + t f(x_2)" /> を得る。<InlineMath math="f'' < 0" /> の場合は <InlineMath math="-f" /> に同じ議論を使えばよい。
                    3つ目の主張は、前の2つと変曲点の定義からただちに従う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.7-3" caption={<>変曲点の左では上に凸（<InlineMath math="f'' < 0" />）、右では下に凸（<InlineMath math="f'' > 0" />）で、接線は曲線を横切る。</>}>
                <Fig2_7_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 グラフの概形と増減表
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">グラフの概形と増減表</h2>

            <p>
                これまでの知識である <InlineMath math="f'(x), f''(x)" /> の符号変化を表にまとめたものを<strong>増減表</strong>と呼びます。
            </p>

            <ContentBox type="remark" title="増減表の作り方とグラフの描き方">
                <p>関数のグラフを描く手順は次の通りです。</p>
                <ol className="list-decimal pl-5 mt-2 space-y-1">
                    <li><strong>定義域</strong>を確認し、必要であれば対称性や周期性を調べる。</li>
                    <li><InlineMath math="f'(x)" /> を計算し、<InlineMath math="f'(x) = 0" /> となる <InlineMath math="x" /> を求める。</li>
                    <li><InlineMath math="f''(x)" /> を計算し、<InlineMath math="f''(x) = 0" /> となる <InlineMath math="x" /> を求める。</li>
                    <li>以上の <InlineMath math="x" /> を用いて増減表を作成し、<InlineMath math="f(x), f'(x), f''(x)" /> の符号と変化をまとめる。</li>
                    <li>極値や変曲点の座標、<InlineMath math="x" />切片・<InlineMath math="y" />切片などの特徴的な点を計算する。</li>
                    <li>極限（<InlineMath math="x \to \pm\infty" /> や漸近線）を調べる。</li>
                    <li>増減表と計算結果を元に、なめらかな曲線でグラフを描く。</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">この手順を、3次関数で実行してみます。</p>

            <ContentBox type="example" title="Example 2.7-3 （増減表の例）">
                <p>
                    <InlineMath math="f(x) = x^3 - 3x" /> のグラフを描くための事前準備をする。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <ul className="list-disc pl-5 mt-1 space-y-2">
                    <li><InlineMath math="f'(x) = 3x^2 - 3 = 3(x-1)(x+1)" />。したがって <InlineMath math="x = \pm 1" /> で <InlineMath math="f'(x) = 0" />。</li>
                    <li><InlineMath math="f''(x) = 6x" />。したがって <InlineMath math="x = 0" /> で <InlineMath math="f''(x) = 0" />。</li>
                </ul>
            <p className="mt-3">増減表：</p>
                <div className="overflow-x-auto mt-2">
                    <table className="min-w-full border-collapse border border-slate-300 dark:border-slate-600 text-center">
                        <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800">
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="x" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="\cdots" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="-1" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="\cdots" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="0" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="\cdots" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="1" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="\cdots" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 p-2 font-bold"><InlineMath math="f'(x)" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="+" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="0" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="-" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="-" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="-" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="0" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="+" /></td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 p-2 font-bold"><InlineMath math="f''(x)" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="-" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="-" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="-" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="0" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="+" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="+" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2"><InlineMath math="+" /></td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 p-2 font-bold"><InlineMath math="f(x)" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2">⤴ (上凸増)</td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2">2 (極大)</td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2">⤵ (上凸減)</td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2">0 (変曲点)</td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2">⤵ (下凸減)</td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2">-2 (極小)</td>
                                <td className="border border-slate-300 dark:border-slate-600 p-2">⤴ (下凸増)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </ContentBox>

            <p className="leading-relaxed">この関数では、<InlineMath math="f'(x) = 3(x+1)(x-1)" /> の符号が <InlineMath math="x = \pm 1" /> で入れ替わるので、そこで極大と極小になります。逆に、<InlineMath math="f(x) = x^3" /> のように、<InlineMath math="f'(0) = 0" /> でも符号が変わらなければ、極値ではありません。候補を見つけたら、前後の符号を必ず確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§2.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>平均値の定理</strong>は、微分の理論を支える重要な定理である（Theorem 2.7-2）。</li>
                    <li><InlineMath math="f'(x)" /> の符号から関数の<strong>増減</strong>と<strong>極値</strong>がわかる（Proposition 2.7-1, Definition 2.7-1）。</li>
                    <li><InlineMath math="f''(x)" /> の符号から曲線の<strong>凹凸</strong>と<strong>変曲点</strong>がわかる（Proposition 2.7-2, Definition 2.7-2）。</li>
                    <li>これらをまとめた<strong>増減表</strong>を作成することで、関数のグラフの概形を正確に描くことができる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
