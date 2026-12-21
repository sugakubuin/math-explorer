import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConstantDepthLowerBounds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見たように、ほとんどすべてのブール関数は、巨大な回路を必要とします。しかし、NP の具体的な問題について、実際に大きな回路が必要だと示すのは、非常に難しい問題です。この節では、回路の深さを定数に制限すると、実際に下界が証明できることを、パリティ関数（入力の 1 の個数が奇数かどうか）を例に見ていきます。結論は、パリティは、定数深さ、多項式サイズの回路では計算できない、というものです。</p>

            <p className="leading-relaxed">証明は、ラズボロフとスモレンスキーによる、美しい議論です。回路の各ゲートを、有限体 <InlineMath math="\mathbb{F}_3" /> 上の、次数の低い多項式で近似し、定数深さの回路は、次数の低い 1 つの多項式で、ほとんどの入力に対して近似されることを示します。一方で、パリティは、次数の低い多項式では近似できないことを、数え上げで示します。この 2 つが矛盾することで、結論が従います。途中で確率を使うので、有限確率空間の基礎も、あわせて用意します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定数深さ回路と確率の準備</h2>

            <p className="leading-relaxed">深さを定数に制限した回路では、ゲートの入力の個数に制限をつけないことが、重要です。入力が 2 個までのゲートでは、深さ <InlineMath math="O(1)" /> では、一部の入力にしか届かないので、意味のあるクラスになりません。</p>

            <ContentBox type="definition" title={<span>Definition 5.2-1 (クラス AC<sup>0</sup>)</span>}>
                <p>入力辺の個数に制限のない <InlineMath math="\land" /> ゲートと <InlineMath math="\lor" /> ゲート、および <InlineMath math="\lnot" /> ゲートからなる回路を、<b>無制限ファンインの回路</b>という。深さは、<InlineMath math="\land" /> と <InlineMath math="\lor" /> のゲートの層の個数で数える。深さが定数 <InlineMath math="d" /> 以下で、サイズが多項式の、無制限ファンインの回路族で判定できる言語の全体を、<b>AC<sup>0</sup></b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (OR とパリティ)">
                <p>入力 <InlineMath math="n" /> ビットの OR は、入力辺 <InlineMath math="n" /> 本の <InlineMath math="\lor" /> ゲート 1 つで、深さ 1、サイズ 1 で計算できる。AND も同様である。</p>
                <p className="mt-2">パリティは、深さ 2 の回路で計算できるが、サイズが指数になる。パリティが 1 になる入力は、1 の個数が奇数の <InlineMath math="2^{n-1}" /> 個で、それぞれを、<InlineMath math="\land" /> ゲート（入力が、各変数かその否定の <InlineMath math="n" /> 本）で見分けて、<InlineMath math="\lor" /> ゲートでまとめれば、サイズ <InlineMath math="2^{n-1} + 1" /> の深さ 2 の回路になる。<InlineMath math="n = 4" /> のとき、<InlineMath math="2^3 + 1 = 9" /> ゲートである。この節の定理は、深さが定数のままでは、サイズを多項式にできないことを示す。</p>
            </ContentBox>

            <p className="leading-relaxed">続いて、確率を扱うための、最小限の準備をします。以下では、確率空間は、すべて有限集合の上のものに限ります。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (有限確率空間、事象、独立性、確率変数、期待値)">
                <p>有限集合 <InlineMath math="\Omega" /> と、各元 <InlineMath math="\omega \in \Omega" /> に対して、<InlineMath math="\Pr[\omega] \ge 0" /> を与え、<InlineMath math="\displaystyle \sum_{\omega} \Pr[\omega] = 1" /> となるものを、<b>有限確率空間</b>という。部分集合 <InlineMath math="A \subseteq \Omega" /> を<b>事象</b>といい、<InlineMath math="\displaystyle \Pr[A] = \sum_{\omega \in A} \Pr[\omega]" /> と定める。2 つの事象 <InlineMath math="A, B" /> が<b>独立</b>であるとは、次が成り立つことをいう。</p>
                <BlockMath math="\Pr[A \cap B] = \Pr[A] \cdot \Pr[B]" />
                <p><InlineMath math="\Omega" /> から数の集合への関数 <InlineMath math="X" /> を<b>確率変数</b>といい、<InlineMath math="X" /> の<b>期待値</b>を、次で定める。</p>
                <BlockMath math="\mathrm{E}[X] = \sum_{\omega \in \Omega} \Pr[\omega] \cdot X(\omega)" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.2-2 (硬貨と <InlineMath math="\mathbb{F}_3" /> の乱数)</span>}>
                <p>3 枚の硬貨を投げる実験は、<InlineMath math="\Omega = \{0, 1\}^3" /> の、各元の確率が <InlineMath math="1/8" /> の確率空間である。事象 <InlineMath math="A = \{\text{1 枚目が 1}\}" /> と <InlineMath math="B = \{\text{2 枚目が 1}\}" /> は、<InlineMath math="\Pr[A] = \Pr[B] = 1/2" /> で、<InlineMath math="\Pr[A \cap B] = 2/8 = 1/4 = \Pr[A] \Pr[B]" /> なので、独立である。1 の個数を表す確率変数 <InlineMath math="X" /> の期待値は、<InlineMath math="(0 \cdot 1 + 1 \cdot 3 + 2 \cdot 3 + 3 \cdot 1) / 8 = 3/2" /> である。</p>
                <p className="mt-2">もう 1 つの例は、<InlineMath math="\mathbb{F}_3 = \{0, 1, 2\}" />（3 を法とする整数）の、一様な乱数 <InlineMath math="r" /> で、各値の確率が <InlineMath math="1/3" /> である。独立な 2 つの乱数 <InlineMath math="r_1, r_2" /> について、和 <InlineMath math="r_1 + r_2" /> は、<InlineMath math="(r_1, r_2)" /> の 9 通りのうち、各値がちょうど 3 通りずつなので、やはり一様である。</p>
            </ContentBox>

            <p className="leading-relaxed">確率について、次の 3 つの基本的な事実を使います。どれも、定義から、すぐに従います。合併上界（がっぺいじょうかい、union bound）は、複数の悪いことのどれかが起こる確率を、個別の確率の和で、上から押さえるものです。平均の原理は、平均が大きければ、大きい値をとる場合が、少なくとも 1 つあるという、当たり前の事実です。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (確率の基本事実)">
                <p>有限確率空間について、次が成り立つ。</p>
                <p>(1) (合併上界) 事象 <InlineMath math="A_1, \ldots, A_m" /> について、次が成り立つ。</p>
                <BlockMath math="\Pr\Bigl[\bigcup_{i=1}^{m} A_i\Bigr] \le \sum_{i=1}^{m} \Pr[A_i]" />
                <p>(2) (期待値の線形性) 確率変数 <InlineMath math="X_1, \ldots, X_m" /> について、<InlineMath math="\mathrm{E}[X_1 + \cdots + X_m] = \mathrm{E}[X_1] + \cdots + \mathrm{E}[X_m]" /> である。</p>
                <p>(3) (平均の原理) <InlineMath math="\mathrm{E}[X] \ge c" /> ならば、<InlineMath math="X(\omega) \ge c" /> となる <InlineMath math="\omega" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 合併 <InlineMath math="\bigcup A_i" /> の各元 <InlineMath math="\omega" /> は、少なくとも 1 つの <InlineMath math="A_i" /> に属するので、<InlineMath math="\displaystyle \Pr[\bigcup A_i] = \sum_{\omega \in \bigcup A_i} \Pr[\omega]" /> は、各 <InlineMath math="\Pr[A_i]" /> の和で、<InlineMath math="\omega" /> が重複して数えられる分だけ、小さい。</p>
                <p className="mt-2">(2) <InlineMath math="\displaystyle \mathrm{E}[\sum X_i] = \sum_{\omega} \Pr[\omega] \sum_i X_i(\omega) = \sum_i \sum_{\omega} \Pr[\omega] X_i(\omega) = \sum_i \mathrm{E}[X_i]" /> である（有限和の順序は入れ替えられる）。</p>
                <p className="mt-2">(3) すべての <InlineMath math="\omega" /> で <InlineMath math="X(\omega) < c" /> とすると、<InlineMath math="\mathrm{E}[X] = \sum \Pr[\omega] X(\omega) < c \sum \Pr[\omega] = c" /> となり、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式による近似</h2>

            <p className="leading-relaxed">回路のゲートを、多項式で近似します。<InlineMath math="\mathbb{F}_3" /> 上の多項式を使うのが、この方法の要点です。<InlineMath math="\mathbb{F}_3" /> では、0 でない元の 2 乗が、必ず 1 になるからです（<InlineMath math="1^2 = 1" />、<InlineMath math="2^2 = 4 = 1" />）。この性質で、0 か 1 かの判定を、2 乗で表せます。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (OR ゲートの確率的多項式による近似)">
                <p>整数 <InlineMath math="k, t \ge 1" /> について、<InlineMath math="\mathbb{F}_3" /> 上の <InlineMath math="k" /> 変数の多項式の確率分布で、次をみたすものがある。ここで、すべての多項式の次数は <InlineMath math="2t" /> 以下であり、どの入力 <InlineMath math="a \in \{0, 1\}^k" /> についても、分布から選んだ多項式 <InlineMath math="p" /> が、次をみたす確率は、<InlineMath math="1 - 3^{-t}" /> 以上である。</p>
                <BlockMath math="p(a) = \mathrm{OR}(a_1, \ldots, a_k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r_1, \ldots, r_k" /> を、<InlineMath math="\mathbb{F}_3" /> の、独立な一様な乱数とし、<InlineMath math="q(a) = (r_1 a_1 + \cdots + r_k a_k)^2" /> とおく。<InlineMath math="q" /> は次数 2 の多項式である。入力 <InlineMath math="a" /> をひとつ固定する。</p>
                <p className="mt-2"><InlineMath math="a = (0, \ldots, 0)" /> のとき、<InlineMath math="q(a) = 0 = \mathrm{OR}(a)" /> である。<InlineMath math="a" /> に 1 が含まれるとき、<InlineMath math="S = \{i \mid a_i = 1\} \ne \emptyset" /> として、<InlineMath math="\displaystyle \sum_i r_i a_i = \sum_{i \in S} r_i" /> である。<InlineMath math="S" /> の 1 つの元 <InlineMath math="i_0" /> を除いた乱数の値を決めて、<InlineMath math="r_{i_0}" /> を動かすと、この和は、3 つの値をちょうど 1 回ずつとる。よって、和が 0 になる確率は <InlineMath math="1/3" /> である。0 でないとき、<InlineMath math="\mathbb{F}_3" /> での 2 乗は 1 になるので、<InlineMath math="q(a) = 1 = \mathrm{OR}(a)" /> である。したがって、<InlineMath math="q(a) = \mathrm{OR}(a)" /> である確率は、少なくとも <InlineMath math="2/3" /> で、いずれの場合も <InlineMath math="q(a) \in \{0, 1\}" /> である。</p>
                <p className="mt-2">この誤りを、<InlineMath math="t" /> 個の独立な <InlineMath math="q_1, \ldots, q_t" /> で小さくする。次の多項式 <InlineMath math="p" /> を作る。</p>
                <BlockMath math="p(a) = 1 - \prod_{j=1}^{t} \bigl(1 - q_j(a)\bigr)" />
                <p className="mt-2">次数は <InlineMath math="2t" /> 以下である。<InlineMath math="a = (0, \ldots, 0)" /> のとき、すべての <InlineMath math="q_j(a) = 0" /> なので <InlineMath math="p(a) = 0" /> で正しい。<InlineMath math="a" /> に 1 が含まれるとき、<InlineMath math="q_j(a) \in \{0, 1\}" /> なので、<InlineMath math="p(a) = 1" /> であることは、少なくとも 1 つの <InlineMath math="j" /> で <InlineMath math="q_j(a) = 1" /> であることと同値である。すべての <InlineMath math="q_j(a)" /> が 0 になる確率は、独立性により、<InlineMath math="(1/3)^t = 3^{-t}" /> 以下である。よって、<InlineMath math="p(a) = \mathrm{OR}(a)" /> である確率は、<InlineMath math="1 - 3^{-t}" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3 入力の OR で、この確率を、実際に数えて確かめます。確率の計算は、乱数の値の組を、すべて列挙すれば、有限の数え上げになります。</p>

            <ContentBox type="example" title="Example 5.2-3 (3 入力の OR)">
                <p><InlineMath math="k = 3" />、<InlineMath math="t = 1" /> とする。<InlineMath math="(r_1, r_2, r_3)" /> は 27 通りある。入力 <InlineMath math="a = (1, 1, 0)" /> では、<InlineMath math="q(a) = (r_1 + r_2)^2" /> で、<InlineMath math="r_1 + r_2 = 0" /> となる <InlineMath math="(r_1, r_2)" /> は 9 通りのうち 3 通り（<InlineMath math="(0,0), (1,2), (2,1)" />）で、<InlineMath math="r_3" /> は自由なので、27 通りのうち 9 通りで <InlineMath math="q(a) = 0" /> となり、誤る確率は <InlineMath math="9/27 = 1/3" /> である。入力 <InlineMath math="a = (1, 1, 1)" /> では、<InlineMath math="r_1 + r_2 + r_3 = 0" /> となる組が 9 通りあって、誤る確率は同じく <InlineMath math="1/3" /> である。入力 <InlineMath math="a = (0, 0, 0)" /> では、誤りは起こらない。</p>
                <p className="mt-2"><InlineMath math="t = 2" /> にすると、独立な 2 組の乱数を使うので、誤る確率は、<InlineMath math="(1/3)^2 = 1/9" /> に下がる。この場合の多項式は、<InlineMath math="p = 1 - (1 - q_1)(1 - q_2)" /> で、次数は 4 である。<InlineMath math="a = (1, 1, 0)" /> で、<InlineMath math="q_1(a) = q_2(a) = 0" /> となる確率は、<InlineMath math="(1/3) \times (1/3) = 1/9" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この近似を、回路全体に適用します。各ゲートを近似する多項式を、層ごとに合成すると、全体の次数は、深さに応じて、指数的に増えます。深さが定数なら、次数は、<InlineMath math="t" /> の定数乗で済みます。</p>

            <ContentBox type="lemma" title="Lemma 5.2-2 (定数深さ回路の多項式による近似)">
                <p>深さ <InlineMath math="d" />、サイズ <InlineMath math="s" /> の、無制限ファンインの回路 <InlineMath math="C" /> と、整数 <InlineMath math="t \ge 1" /> について、<InlineMath math="\mathbb{F}_3" /> 上の次数 <InlineMath math="(2t)^d" /> 以下の多項式 <InlineMath math="P" /> で、次をみたすものが存在する。</p>
                <BlockMath math="\#\bigl\{a \in \{0, 1\}^n \mid P(a) = C(a)\bigr\} \ge \bigl(1 - s \cdot 3^{-t}\bigr) 2^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="\land" /> ゲートと <InlineMath math="\lor" /> ゲートについて、Lemma 5.2-1 の確率的多項式を、独立に選ぶ。<InlineMath math="\land" /> ゲートは、<InlineMath math="\mathrm{AND}(b) = 1 - \mathrm{OR}(1 - b_1, \ldots, 1 - b_k)" /> と書き直して、OR の近似を使う。<InlineMath math="\lnot" /> ゲートには、<InlineMath math="1 - b" /> という次数 1 の多項式を、そのまま使う。各ゲートの多項式を、入力辺の元のゲートの多項式の値で評価して合成し、出力ゲートの多項式を <InlineMath math="P_C" /> とする。<InlineMath math="P_C" /> は、選び方に依存する、確率的な多項式である。</p>
                <p className="mt-2">次数を調べる。入力節点の多項式は <InlineMath math="x_i" /> で次数 1 であり、各層で、次数は、多くとも <InlineMath math="2t" /> 倍になる（<InlineMath math="\lnot" /> ゲートでは変わらない）。深さ <InlineMath math="d" /> で、出力の次数は <InlineMath math="(2t)^d" /> 以下である。</p>
                <p className="mt-2">入力 <InlineMath math="a" /> を 1 つ固定する。各ゲート <InlineMath math="g" /> について、<InlineMath math="g" /> の、入力辺の元のゲートの、真の値（<InlineMath math="a" /> に対する値）を、<InlineMath math="g" /> の多項式に代入した値が、<InlineMath math="g" /> の真の値に等しい、という事象を <InlineMath math="G_g" /> とする。Lemma 5.2-1 により、<InlineMath math="\Pr[\overline{G_g}] \le 3^{-t}" /> である。すべてのゲートで <InlineMath math="G_g" /> が成り立てば、入力から出力へ順に、多項式の値が、真の値に等しいことが、帰納的に分かるので、<InlineMath math="P_C(a) = C(a)" /> である。合併上界（Proposition 5.2-1 (1)）により、<InlineMath math="\Pr[P_C(a) \ne C(a)] \le s \cdot 3^{-t}" /> である。</p>
                <p className="mt-2">次に、一致する入力の個数を数える。<InlineMath math="P_C(a) = C(a)" /> となる入力 <InlineMath math="a" /> の個数を、確率変数 <InlineMath math="\displaystyle X = \sum_a \mathbf{1}[P_C(a) = C(a)]" /> とすると、期待値の線形性により、<InlineMath math="\displaystyle \mathrm{E}[X] = \sum_a \Pr[P_C(a) = C(a)] \ge 2^n (1 - s \cdot 3^{-t})" /> である。平均の原理（Proposition 5.2-1 (3)）により、<InlineMath math="X" /> がこの値以上となる選び方が存在し、その選び方で定まる多項式が、求める <InlineMath math="P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パリティの下界</h2>

            <p className="leading-relaxed">今度は、逆の側、すなわち、パリティは、次数の低い多項式では、ほとんどの入力で近似できないことを示します。数え上げに使う、2 項係数の評価から始めます。</p>

            <ContentBox type="lemma" title="Lemma 5.2-3 (中央の 2 項係数の評価)">
                <p>すべての <InlineMath math="n \ge 1" /> について、次が成り立つ。</p>
                <BlockMath math="\binom{n}{\lfloor n/2 \rfloor} \le \frac{2^n}{\sqrt{n}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="n = 2m" /> が偶数の場合を、<InlineMath math="a_m = \binom{2m}{m} / 4^m" /> とおいて、<InlineMath math="a_m^2 \le 1/(2m+1)" /> を、<InlineMath math="m" /> についての帰納法で示す。<InlineMath math="a_0 = 1" /> で成り立つ。<InlineMath math="\binom{2m}{m} = \binom{2m-2}{m-1} \cdot \frac{2m(2m-1)}{m^2}" /> なので、<InlineMath math="a_m = a_{m-1} \cdot \frac{2m - 1}{2m}" /> である。よって、次が成り立つ。</p>
                <BlockMath math="a_m^2 = a_{m-1}^2 \cdot \frac{(2m-1)^2}{(2m)^2} \le \frac{1}{2m-1} \cdot \frac{(2m-1)^2}{(2m)^2} = \frac{2m-1}{4m^2}" />
                <p className="mt-2"><InlineMath math="(2m - 1)(2m + 1) = 4m^2 - 1 \le 4m^2" /> なので、<InlineMath math="\frac{2m-1}{4m^2} \le \frac{1}{2m+1}" /> であり、帰納法が完成する。したがって、<InlineMath math="\binom{2m}{m} \le 4^m / \sqrt{2m+1} = 2^n / \sqrt{n+1} \le 2^n/\sqrt{n}" /> である。</p>
                <p className="mt-2"><InlineMath math="n = 2m + 1" /> が奇数の場合は、<InlineMath math="\binom{2m+1}{m} = \frac{1}{2}\binom{2m+2}{m+1}" /> なので、偶数の場合の結果を <InlineMath math="n + 1 = 2m + 2" /> に適用して、<InlineMath math="\binom{2m+1}{m} \le \frac{1}{2} \cdot \frac{2^{n+1}}{\sqrt{n+2}} = \frac{2^n}{\sqrt{n+2}} \le \frac{2^n}{\sqrt{n}}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、パリティが次数の低い多項式で近似できないことを示します。ここで、0 と 1 の代わりに、1 と <InlineMath math="-1" /> を使う座標の取り替えが、計算を楽にします。<InlineMath math="\mathbb{F}_3" /> では、<InlineMath math="2 = -1" /> なので、<InlineMath math="y_i = 1 + x_i" /> とおくと、<InlineMath math="x_i = 0" /> が <InlineMath math="y_i = 1" /> に、<InlineMath math="x_i = 1" /> が <InlineMath math="y_i = -1" /> に対応します。</p>

            <ContentBox type="lemma" title="Lemma 5.2-4 (パリティの近似の次数の下界)">
                <p><InlineMath math="n \ge 100" /> とする。<InlineMath math="\mathbb{F}_3" /> 上の <InlineMath math="n" /> 変数の多項式 <InlineMath math="P" /> が、パリティ関数と、少なくとも <InlineMath math="0.9 \cdot 2^n" /> 個の入力 <InlineMath math="x \in \{0, 1\}^n" /> で一致するならば、<InlineMath math="P" /> の次数は <InlineMath math="\sqrt{n}/10" /> より大きい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> の次数を <InlineMath math="D" /> とし、<InlineMath math="D \le \sqrt{n}/10" /> と仮定して、矛盾を導く。パリティ <InlineMath math="\oplus(x)" /> は、<InlineMath math="y_i = 1 + x_i" /> として <InlineMath math="\displaystyle \oplus(x) = 2 + \prod_i y_i" /> と書ける（<InlineMath math="\mathbb{F}_3" /> で、<InlineMath math="\prod y_i = (-1)^{|x|}" /> が 1 のとき <InlineMath math="2 + 1 = 0" />、<InlineMath math="-1" /> のとき <InlineMath math="2 + 2 = 1" />）。<InlineMath math="Q(y) = P(y - 1) - 2" /> とおくと、<InlineMath math="Q" /> は次数が <InlineMath math="D" /> 以下の多項式で、<InlineMath math="P" /> が <InlineMath math="\oplus" /> と一致する入力に対応する <InlineMath math="y" /> の集合 <InlineMath math="G \subseteq \{1, -1\}^n" /> では、<InlineMath math="\displaystyle Q(y) = \prod_i y_i" /> である。<InlineMath math="|G| \ge 0.9 \cdot 2^n" /> である。</p>
                <p className="mt-2">まず、<InlineMath math="\{1, -1\}^n" /> の上の、どんな関数も、<InlineMath math="\displaystyle y_S = \prod_{i \in S} y_i" />（<InlineMath math="S \subseteq \{1, \ldots, n\}" />）の線形結合で書けることを確かめる。点 <InlineMath math="z" /> の指示関数は、<InlineMath math="\displaystyle \prod_i \frac{1 + z_i y_i}{2}" /> で、<InlineMath math="y_i = z_i" /> のときだけ 1 になる（<InlineMath math="\mathbb{F}_3" /> で 2 は可逆）。展開して、<InlineMath math="y_i^2 = 1" /> を使えば、<InlineMath math="y_S" /> の線形結合である。</p>
                <p className="mt-2"><InlineMath math="G" /> の上の関数 <InlineMath math="f : G \to \mathbb{F}_3" /> を、<InlineMath math="G" /> の外では 0 と定めて延長し、<InlineMath math="\displaystyle \sum_S c_S y_S" /> と書く。<InlineMath math="|S| > n/2 + D" /> である <InlineMath math="S" /> について、<InlineMath math="y_S = y_{[n]} \cdot y_{S^c}" /> であり（<InlineMath math="y_{S^c}^2 = 1" /> による）、<InlineMath math="G" /> の上では <InlineMath math="y_{[n]} = Q(y)" /> なので、<InlineMath math="y_S = Q(y) \cdot y_{S^c}" /> である。これは、次数が <InlineMath math="D + (n - |S|) < n/2" /> の多項式（<InlineMath math="y_i^2 = 1" /> で簡約したもの）である。したがって、<InlineMath math="f" /> は、<InlineMath math="G" /> の上で、次数が <InlineMath math="n/2 + D" /> 以下の、<InlineMath math="y_S" /> の線形結合と一致する。</p>
                <p className="mt-2">よって、<InlineMath math="G" /> の上の関数の個数 <InlineMath math="3^{|G|}" /> は、そのような線形結合の個数、つまり、<InlineMath math="3^M" /> 以下である。ここで、<InlineMath math="\displaystyle M = \sum_{i \le n/2 + D} \binom{n}{i}" /> は、<InlineMath math="|S| \le n/2 + D" /> である <InlineMath math="S" /> の個数である。したがって、<InlineMath math="|G| \le M" /> である。<InlineMath math="M" /> を評価する。<InlineMath math="i \le n/2" /> の部分は、対称性により、高々 <InlineMath math="2^{n-1} + \frac{1}{2}\binom{n}{\lfloor n/2 \rfloor}" /> であり、<InlineMath math="n/2 < i \le n/2 + D" /> の部分は、高々 <InlineMath math="D" /> 項で、各項は <InlineMath math="\binom{n}{\lfloor n/2 \rfloor}" /> 以下である。Lemma 5.2-3 と <InlineMath math="D \le \sqrt{n}/10" />、<InlineMath math="n \ge 100" /> により、次が成り立つ。</p>
                <BlockMath math="M \le 2^{n-1} + (D + 1)\frac{2^n}{\sqrt{n}} \le 2^n \Bigl(\frac{1}{2} + \frac{1}{10} + \frac{1}{\sqrt{n}}\Bigr) \le 0.7 \cdot 2^n" />
                <p className="mt-2">これは <InlineMath math="|G| \ge 0.9 \cdot 2^n" /> に反する。よって <InlineMath math="D > \sqrt{n}/10" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 つの補題を比べると、パリティの下界が得られます。回路による近似の次数は <InlineMath math="(\log n)" /> の定数乗、パリティの近似に必要な次数は <InlineMath math="\sqrt{n}" /> 程度で、この 2 つは、大きな <InlineMath math="n" /> で、両立しません。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.2-1 (パリティは AC<sup>0</sup> に属さない)</span>}>
                <p>パリティ関数を計算する、定数深さ、多項式サイズの無制限ファンインの回路族は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>パリティを計算する回路族があり、深さが定数 <InlineMath math="d" />、サイズが <InlineMath math="s(n) \le n^c" /> であるとして、矛盾を導く。<InlineMath math="t = \lceil \log_3 (10 s(n)) \rceil" /> とおくと、<InlineMath math="s(n) \cdot 3^{-t} \le 1/10" /> で、<InlineMath math="t = O(\log n)" /> である。Lemma 5.2-2 により、次数が <InlineMath math="(2t)^d = O((\log n)^d)" /> 以下の多項式 <InlineMath math="P" /> で、パリティと、少なくとも <InlineMath math="(1 - 1/10) 2^n = 0.9 \cdot 2^n" /> 個の入力で一致するものが存在する。</p>
                <p className="mt-2">一方、Lemma 5.2-4 により、<InlineMath math="n \ge 100" /> では、そのような多項式の次数は、<InlineMath math="\sqrt{n}/10" /> より大きい。しかし、<InlineMath math="O((\log n)^d)" /> は <InlineMath math="\sqrt{n}/10" /> より、十分大きな <InlineMath math="n" /> で小さくなるので、矛盾する。よって、そのような回路族はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明で、下界が現れるまでに、どのくらい大きな <InlineMath math="n" /> が必要か、具体的な数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 5.2-4 (深さ 3、サイズ <InlineMath math="n^2" /> の回路の場合)</span>}>
                <p>深さ <InlineMath math="d = 3" />、サイズ <InlineMath math="s = n^2" /> の回路を考える。<InlineMath math="n = 10^4" /> のとき、<InlineMath math="10 s = 10^9" /> で、<InlineMath math="t = \lceil \log_3 10^9 \rceil = 19" /> であり、次数は <InlineMath math="(2t)^3 = 38^3 = 54872" /> 以下である。一方、<InlineMath math="\sqrt{n}/10 = 10" /> なので、<InlineMath math="54872 > 10" /> で、矛盾は起きない。この <InlineMath math="n" /> では、定理は、何も言えない。</p>
                <p className="mt-2"><InlineMath math="n = 10^{20}" /> のとき、<InlineMath math="10 s = 10^{41}" /> で、<InlineMath math="t = \lceil \log_3 10^{41} \rceil = 86" /> であり、次数は <InlineMath math="(2t)^3 = 172^3 = 5088448" /> 以下である。一方、<InlineMath math="\sqrt{n}/10 = 10^9" /> なので、<InlineMath math="5088448 < 10^9" /> となり、矛盾する。この回路は、<InlineMath math="n = 10^{20}" /> 以上で、パリティを計算できない。下界は、漸近的な（<InlineMath math="n" /> が十分大きい場合の）結果である。</p>
            </ContentBox>

            <p className="leading-relaxed">この結果の、より強い版と、関連する結果をまとめます。</p>

            <ContentBox type="remark" title="スイッチング補題と、より強い下界">
                <p>パリティが AC<sup>0</sup> に属さないことは、ファースト、サクス、シプサーと、アイタイによって、1980 年代はじめに、はじめて示されました。その後、ヘースタッド（Håstad）が、<b>スイッチング補題</b>という、回路のランダムな制限（一部の入力をランダムに固定すること）の下で、回路が簡単になることを示す補題で、深さ <InlineMath math="d" /> の回路でパリティを計算するには、サイズ <InlineMath math="2^{\Omega(n^{1/(d-1)})}" /> が必要であることを示しました。この下界は、ほぼ最適です。</p>
                <p className="mt-2">この節の、多項式による証明は、ラズボロフとスモレンスキーによるもので、より一般に、素数 <InlineMath math="p" /> を法とする和の関数が、異なる素数 <InlineMath math="q" /> を法とする和のゲートを加えた回路でも、計算できないことを示せます。ただし、<InlineMath math="\mathrm{AC}^0" /> に、合成数を法とするゲートを加えた回路（<InlineMath math="\mathrm{ACC}^0" />）の下界は、限られた結果しか得られていません。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、回路ではなく、乱数を使って計算する機械を調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無制限ファンインの定数深さ多項式サイズ回路のクラスを <InlineMath math="\mathrm{AC}^0" /> という。確率の基礎として、合併上界、期待値の線形性、平均の原理を用いる（Definition 5.2-1、Proposition 5.2-1）。</li>
                    <li>OR ゲートは、<InlineMath math="\mathbb{F}_3" /> 上の次数 <InlineMath math="2t" /> の確率的多項式で、誤り <InlineMath math="3^{-t}" /> 以下で近似できる。深さ <InlineMath math="d" />、サイズ <InlineMath math="s" /> の回路は、次数 <InlineMath math="(2t)^d" /> の多項式で、入力の <InlineMath math="1 - s \cdot 3^{-t}" /> 以上の割合で近似できる（Lemma 5.2-1、Lemma 5.2-2）。</li>
                    <li>パリティを <InlineMath math="0.9 \cdot 2^n" /> 個以上の入力で近似する多項式の次数は、<InlineMath math="\sqrt{n}/10" /> より大きい（Lemma 5.2-4）。この 2 つから、パリティは AC<sup>0</sup> に属さない（Theorem 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
