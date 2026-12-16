import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalSpacesAndUrysohn() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                分離公理の頂点に近いのが<strong>正規空間 (Normal space)</strong> です。
                ここでは「閉集合と閉集合」そのものを完全に引き離すことができます。
                この性質は、位相空間の上に連続関数を豊富に作り出すための鍵となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規空間の定義</h2>


            <p>
                最後に、互いに素な2つの閉集合を開集合で分離できるという条件を定義します。
            </p>
            <ContentBox type="definition" title="Definition 6.4-1 (正規空間 / T4 空間)">
                <p>
                    位相空間 <InlineMath math="X" /> が <strong>正規空間 (Normal space)</strong> であるとは、
                    互いに交わらない任意の2つの閉集合 <InlineMath math="F_1, F_2 \subset X" /> に対し、
                    <InlineMath math="F_1 \subset U" />, <InlineMath math="F_2 \subset V" /> かつ <strong><InlineMath math="U \cap V = \emptyset" /></strong>
                    を満たす開集合 <InlineMath math="U, V" /> が存在することをいう。
                </p>
                <p className="mt-2">
                    正規空間かつ T1 空間であるものを <strong>T4 空間</strong> と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (距離空間は正規)">
                <p>距離空間 <InlineMath math="(X, d)" /> は正規である。互いに交わらない空でない閉集合 <InlineMath math="F_1, F_2" /> をとり、<InlineMath math="U = \{ x \mid d(x, F_1) < d(x, F_2) \}" />、<InlineMath math="V = \{ x \mid d(x, F_2) < d(x, F_1) \}" /> とおく。<InlineMath math="x \mapsto d(x, F_i)" /> は連続であるから <InlineMath math="U, V" /> は開集合であり、<InlineMath math="U \cap V = \emptyset" /> である。<InlineMath math="x \in F_1" /> ならば <InlineMath math="d(x, F_1) = 0" /> であり、<InlineMath math="F_2" /> は閉集合で <InlineMath math="x \notin F_2" /> であるから <InlineMath math="d(x, F_2) > 0" /> となり、<InlineMath math="x \in U" /> である。よって <InlineMath math="F_1 \subset U" /> であり、同様に <InlineMath math="F_2 \subset V" /> である。<InlineMath math="F_1, F_2" /> の一方が空集合の場合は自明である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ウリゾーンの補題</h2>

            <p>
                正規性の本質は、「開集合による分離」が実は「連続関数による分離」を可能にする、という驚くべき飛躍にあります。
            </p>

            <ContentBox type="lemma" title="Lemma 6.4-1 (ウリゾーンの補題 / Urysohn's Lemma)">
                <p>
                    <InlineMath math="X" /> を正規空間、<InlineMath math="F_1, F_2" /> を <InlineMath math="X" /> の互いに交わらない閉集合とする。
                    このとき、連続関数 <InlineMath math="f: X \to [0, 1]" /> であって
                    <BlockMath math="f(F_1) \subset \{0\}, \quad f(F_2) \subset \{1\}" />
                    を満たすものが存在する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉集合 <InlineMath math="F" /> と、<InlineMath math="F" /> を含む開集合 <InlineMath math="U" /> について、<InlineMath math="F \subset V \subset \overline{V} \subset U" /> をみたす開集合 <InlineMath math="V" /> が存在することをまず示す。<InlineMath math="F" /> と <InlineMath math="X \setminus U" /> は交わらない閉集合であるから、正規性より <InlineMath math="F \subset V" />、<InlineMath math="X \setminus U \subset W" />、<InlineMath math="V \cap W = \emptyset" /> をみたす開集合 <InlineMath math="V, W" /> がある。<InlineMath math="V \subset X \setminus W" /> であり <InlineMath math="X \setminus W" /> は閉集合であるから、<InlineMath math="\overline{V} \subset X \setminus W \subset U" /> である。これを (＊) とする。</p>
                <p className="mt-2">二進有理数 <InlineMath math="D_n = \{ k/2^n \mid 0 \leq k \leq 2^n \}" />、<InlineMath math="\displaystyle D = \bigcup_n D_n" /> を用いて、開集合の族 <InlineMath math="\{U_r\}_{r \in D}" /> で次の条件をみたすものを構成する。</p>
                <p className="mt-2">(i) <InlineMath math="F_1 \subset U_0" />、<InlineMath math="U_1 = X \setminus F_2" />。</p>
                <p className="mt-2">(ii) <InlineMath math="r < s" /> ならば <InlineMath math="\overline{U_r} \subset U_s" />。</p>
                <p className="mt-2">まず <InlineMath math="U_1 = X \setminus F_2" /> とおく。<InlineMath math="F_1 \subset U_1" /> であるから、(＊) より <InlineMath math="F_1 \subset U_0 \subset \overline{U_0} \subset U_1" /> をみたす開集合 <InlineMath math="U_0" /> がある。<InlineMath math="D_n" /> の元について <InlineMath math="U_r" /> が (ii) をみたすように定まったとする。<InlineMath math="D_{n+1} \setminus D_n" /> の元 <InlineMath math="r = (2k + 1)/2^{n+1}" /> には隣り合う <InlineMath math="a = k/2^n" />、<InlineMath math="b = (k + 1)/2^n \in D_n" /> があり、<InlineMath math="\overline{U_a} \subset U_b" /> であるから、(＊) より <InlineMath math="\overline{U_a} \subset U_r \subset \overline{U_r} \subset U_b" /> をみたす開集合 <InlineMath math="U_r" /> をとる。このとき <InlineMath math="D_{n+1}" /> の元 <InlineMath math="r < s" /> について (ii) が成り立つことを、場合に分けて確かめる。<InlineMath math="r, s \in D_n" /> のときは帰納法の仮定による。<InlineMath math="r" /> が新しい点で <InlineMath math="s \in D_n" /> のとき、<InlineMath math="r" /> の右隣の <InlineMath math="b \in D_n" /> は <InlineMath math="b \leq s" /> をみたし、<InlineMath math="\overline{U_r} \subset U_b" /> であり、<InlineMath math="b < s" /> ならば <InlineMath math="U_b \subset \overline{U_b} \subset U_s" /> である。<InlineMath math="r \in D_n" /> で <InlineMath math="s" /> が新しい点のとき、<InlineMath math="s" /> の左隣の <InlineMath math="a \in D_n" /> は <InlineMath math="r \leq a" /> をみたし、<InlineMath math="\overline{U_a} \subset U_s" /> であり、<InlineMath math="r < a" /> ならば <InlineMath math="\overline{U_r} \subset U_a \subset \overline{U_a}" /> である。<InlineMath math="r, s" /> がともに新しい点のとき、<InlineMath math="r" /> の右隣 <InlineMath math="b" /> と <InlineMath math="s" /> の左隣 <InlineMath math="a" /> は <InlineMath math="b \leq a" /> をみたし、<InlineMath math="\overline{U_r} \subset U_b \subset U_a \subset \overline{U_a} \subset U_s" /> である。したがって (ii) は <InlineMath math="D_{n+1}" /> でも成り立ち、帰納法により <InlineMath math="D" /> 全体で成り立つ。</p>
                <p className="mt-2"><InlineMath math="f(x) = \inf (\{ r \in D \mid x \in U_r \} \cup \{1\})" /> と定める。<InlineMath math="f(x) \in [0, 1]" /> である。<InlineMath math="x \in F_1" /> ならば、すべての <InlineMath math="r \in D" /> について <InlineMath math="x \in U_0 \subset U_r" /> であるから <InlineMath math="f(x) = 0" /> である。<InlineMath math="x \in F_2" /> ならば、<InlineMath math="x \notin U_1" /> であり <InlineMath math="U_r \subset U_1" /> であるから、すべての <InlineMath math="r" /> について <InlineMath math="x \notin U_r" /> となり <InlineMath math="f(x) = 1" /> である。</p>
                <p className="mt-2">次の2つの事実を示す。(a) <InlineMath math="x \in \overline{U_r}" /> ならば <InlineMath math="f(x) \leq r" />。実際、<InlineMath math="s > r" /> をみたす <InlineMath math="s \in D" /> について <InlineMath math="x \in \overline{U_r} \subset U_s" /> であるから <InlineMath math="f(x) \leq s" /> であり、<InlineMath math="D" /> は稠密であるから <InlineMath math="f(x) \leq r" /> である（<InlineMath math="r = 1" /> のときは自明）。(b) <InlineMath math="x \notin U_r" /> ならば <InlineMath math="f(x) \geq r" />。実際、<InlineMath math="x \in U_s" /> ならば <InlineMath math="s \leq r" /> としたとき <InlineMath math="x \in U_s \subset U_r" /> となり矛盾するから <InlineMath math="s > r" /> であり、よって <InlineMath math="f(x) \geq r" /> である。</p>
                <p className="mt-2"><InlineMath math="0 \leq \alpha \leq 1" /> について、<InlineMath math="\displaystyle f^{-1}([0, \alpha)) = \bigcup_{r < \alpha} U_r" /> と <InlineMath math="\displaystyle f^{-1}((\alpha, 1]) = \bigcup_{r > \alpha} (X \setminus \overline{U_r})" />（和集合は <InlineMath math="r \in D" /> について）が成り立つことを示す。前者は、<InlineMath math="f(x) < \alpha" /> ならば <InlineMath math="x \in U_r" /> をみたす <InlineMath math="r < \alpha" /> があり、逆に <InlineMath math="x \in U_r" />（<InlineMath math="r < \alpha" />）ならば <InlineMath math="f(x) \leq r < \alpha" /> であることからわかる。後者は、<InlineMath math="f(x) > \alpha" /> ならば <InlineMath math="\alpha < r < f(x)" /> をみたす <InlineMath math="r \in D" /> をとると、(a) の対偶より <InlineMath math="x \notin \overline{U_r}" /> であり、逆に <InlineMath math="x \notin \overline{U_r}" />（<InlineMath math="r > \alpha" />）ならば <InlineMath math="x \notin U_r" /> であるから、(b) より <InlineMath math="f(x) \geq r > \alpha" /> であることからわかる。これらは開集合である（<InlineMath math="\alpha < 0" /> または <InlineMath math="\alpha > 1" /> の場合は <InlineMath math="\emptyset" /> または <InlineMath math="X" /> である）。<InlineMath math="(-\infty, \alpha)" />、<InlineMath math="(\alpha, \infty)" /> は <InlineMath math="\mathbb{R}" /> の準開基をなすので、Proposition 3.1-1 (2) と Proposition 5.1-4 により <InlineMath math="f: X \to [0, 1]" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                距離空間では、ウリゾーン関数を明示的に作ることができます。
            </p>
            <ContentBox type="example" title="Example 6.4-2 (距離空間でのウリゾーン関数)">
                <p>距離空間 <InlineMath math="X" /> の互いに交わらない空でない閉集合 <InlineMath math="F_1, F_2" /> について、次の関数は連続で、<InlineMath math="F_1" /> 上で <InlineMath math="0" />、<InlineMath math="F_2" /> 上で <InlineMath math="1" /> をとる。</p>
                <BlockMath math="f(x) = \frac{d(x, F_1)}{d(x, F_1) + d(x, F_2)}" />
                <p className="mt-2">分母は <InlineMath math="F_1 \cap F_2 = \emptyset" /> より常に正であり、<InlineMath math="d(\cdot, F_i)" /> が連続であることから <InlineMath math="f" /> は連続である。距離空間では、ウリゾーンの補題の関数が具体的な式で書ける。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">分離公理の包含関係（T4 まで）</h2>

            <p>
                ウリゾーンの補題を用いると、正規空間が完全正則空間であること、したがって分離公理の包含関係が T4 まで続くことが示されます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (T4 空間は T3.5 空間)">
                <p>T4 空間（T1 空間である正規空間）は完全正則であり、したがって次の包含関係が成り立つ。</p>
                <BlockMath math="T_4 \implies T_{3.5} \implies T_3 \implies T_2 \implies T_1 \implies T_0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> を T4 空間、<InlineMath math="F" /> を閉集合、<InlineMath math="x \notin F" /> とする。T1 性より <InlineMath math="\{x\}" /> は閉集合であり（Proposition 6.1-1）、<InlineMath math="\{x\}" /> と <InlineMath math="F" /> は交わらない。ウリゾーンの補題（Lemma 6.4-1）より、<InlineMath math="f(x) = 0" />、<InlineMath math="f(F) \subset \{1\}" /> をみたす連続関数 <InlineMath math="f: X \to [0, 1]" /> がある。よって <InlineMath math="X" /> は完全正則であり、T1 でもあるから T3.5 である。残りの含意は Proposition 6.3-2 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ティーツェの拡張定理</h2>

            <p>
                ウリゾーンの補題の直接的な帰結であり、解析学において極めて実用的な定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ティーツェの拡張定理 / Tietze Extension Theorem)">
                <p>
                    正規空間 <InlineMath math="X" /> の閉部分空間 <InlineMath math="A" /> 上で定義された連続関数 <InlineMath math="f: A \to \mathbb{R}" /> は、
                    常に <InlineMath math="X" /> 全体で定義された連続関数 <InlineMath math="F: X \to \mathbb{R}" /> に拡張できる。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="f" /> が有界、すなわち <InlineMath math="|f| \leq M" /> をみたす場合に、<InlineMath math="|F| \leq M" /> をみたす拡張 <InlineMath math="F" /> を構成する。</p>
                <p className="mt-2"><InlineMath math="A" /> は閉集合であるから、<InlineMath math="A" /> の閉集合は <InlineMath math="X" /> の閉集合でもある（Proposition 5.1-3 (3)）。<InlineMath math="F_1 = \{ x \in A \mid f(x) \leq -M/3 \}" />、<InlineMath math="F_2 = \{ x \in A \mid f(x) \geq M/3 \}" /> は <InlineMath math="X" /> の互いに交わらない閉集合である。ウリゾーンの補題より、<InlineMath math="F_1" /> 上で <InlineMath math="0" />、<InlineMath math="F_2" /> 上で <InlineMath math="1" /> をとる連続関数 <InlineMath math="h: X \to [0, 1]" /> があり、<InlineMath math="g_1 = (2h - 1) M/3" /> とおくと、<InlineMath math="g_1" /> は <InlineMath math="X" /> 上の連続関数で <InlineMath math="|g_1| \leq M/3" /> であり、<InlineMath math="F_1" /> 上で <InlineMath math="-M/3" />、<InlineMath math="F_2" /> 上で <InlineMath math="M/3" /> をとる。<InlineMath math="A" /> 上で <InlineMath math="|f - g_1| \leq 2M/3" /> である。実際、<InlineMath math="f \leq -M/3" /> の点では <InlineMath math="g_1 = -M/3" /> かつ <InlineMath math="f \geq -M" /> であり、<InlineMath math="f \geq M/3" /> の点でも同様で、<InlineMath math="|f| < M/3" /> の点では <InlineMath math="|f - g_1| < 2M/3" /> である。</p>
                <p className="mt-2"><InlineMath math="f_1 = f - g_1|_A" /> に同じ操作を <InlineMath math="M" /> を <InlineMath math="2M/3" /> に替えて繰り返すと、<InlineMath math="X" /> 上の連続関数 <InlineMath math="g_n" /> で、<InlineMath math="|g_n| \leq \frac{1}{3} (2/3)^{n-1} M" /> かつ <InlineMath math="\displaystyle \left| f - \sum_{k \leq n} g_k |_A \right| \leq (2/3)^n M" /> をみたすものが得られる。<InlineMath math="\displaystyle \sum_n g_n" /> は <InlineMath math="\sum \frac{1}{3} (2/3)^{n-1} M = M" /> で押さえられるので、ワイエルシュトラスの M-判定法により一様収束し、その和 <InlineMath math="G" /> は連続関数である（一様収束する連続関数列の極限は連続）。<InlineMath math="A" /> 上では <InlineMath math="\displaystyle \left| f - \sum_{k \leq n} g_k \right| \leq (2/3)^n M \to 0" /> であるから <InlineMath math="G|_A = f" /> であり、<InlineMath math="|G| \leq M" /> である。</p>
                <p className="mt-2">次に <InlineMath math="f" /> が有界でない場合を扱う。<InlineMath math="\varphi: \mathbb{R} \to (-1, 1)" /> を同相写像とする（Proposition 4.2-1）。<InlineMath math="\varphi \circ f" /> は <InlineMath math="A" /> 上の有界な連続関数であるから、上の結果より <InlineMath math="|G| \leq 1" /> をみたす連続関数 <InlineMath math="G: X \to \mathbb{R}" /> で <InlineMath math="G|_A = \varphi \circ f" /> となるものがある。<InlineMath math="C = \{ x \mid |G(x)| = 1 \}" /> は <InlineMath math="X" /> の閉集合であり、<InlineMath math="A \cap C = \emptyset" /> である（<InlineMath math="A" /> 上では <InlineMath math="|G| = |\varphi \circ f| < 1" />）。ウリゾーンの補題より、<InlineMath math="A" /> 上で <InlineMath math="1" />、<InlineMath math="C" /> 上で <InlineMath math="0" /> をとる連続関数 <InlineMath math="k: X \to [0, 1]" /> がある。<InlineMath math="G' = k G" /> は連続で、<InlineMath math="|G'| < 1" />（<InlineMath math="C" /> の外では <InlineMath math="|G| < 1" />、<InlineMath math="C" /> 上では <InlineMath math="G' = 0" />）であり、<InlineMath math="A" /> 上で <InlineMath math="G' = \varphi \circ f" /> である。したがって <InlineMath math="F = \varphi^{-1} \circ G'" /> が <InlineMath math="f" /> の連続な拡張である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                このように、壁（閉集合）に張り付いたデータは、空間全体の構造を壊すことなく内部（外部）へ広げていくことができます。
            </p>

            <ContentBox type="example" title="Example 6.4-3 (離れた2つの閉区間上の関数の拡張)">
                <p><InlineMath math="X = \mathbb{R}" />（距離空間であるから正規）の閉集合 <InlineMath math="A = [0, 1] \cup [2, 3]" /> 上で、<InlineMath math="f = 0" />（<InlineMath math="[0, 1]" /> 上）、<InlineMath math="f = 1" />（<InlineMath math="[2, 3]" /> 上）とすると、<InlineMath math="f" /> は連続である。Theorem 6.4-1 により <InlineMath math="\mathbb{R}" /> 全体に拡張できる。実際、<InlineMath math="F(x) = 0" />（<InlineMath math="x \leq 1" />）、<InlineMath math="F(x) = x - 1" />（<InlineMath math="1 \leq x \leq 2" />）、<InlineMath math="F(x) = 1" />（<InlineMath math="x \geq 2" />）は貼り合わせ補題（Lemma 3.3-1）により連続であり、<InlineMath math="F|_A = f" /> をみたす。</p>
            </ContentBox>



            <p>
                正規性は正則性よりも真に強い条件です。そのような反例について触れます。
            </p>
            <ContentBox type="remark" title="正則だが正規でない空間">
                <p>分離公理 T3 から T4 への強化は、一般には成り立ちません。たとえば、上半平面 <InlineMath math="\{ (x, y) \mid y \geq 0 \}" /> に、<InlineMath math="y > 0" /> の点では通常の近傍、<InlineMath math="y = 0" /> の点では「その点で境界に接する開円板と点自身の和集合」を近傍とする位相を入れた空間（ニーミツキー平面）は、正則（実は完全正則）ですが正規ではありません。<InlineMath math="y = 0" /> 上の有理数点の集合と無理数点の集合が、開集合で分離できないことが示されます（証明は割愛します）。正規性は、部分空間に遺伝しない点でも、他の分離公理と異なる扱いにくさをもっています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「正規空間（<InlineMath math="T_4" />）とウリゾーンの補題」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §6.5 では「部分空間・積空間と分離公理」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>正規 (T4) 空間</strong>：交わらない閉集合どうしを完全に分離できる。</li>
                    <li><strong>ウリゾーンの補題</strong>：正規性は「連続関数の存在」を保証する。</li>
                    <li><strong>ティーツェの拡張定理</strong>：閉集合上のデータは全体に拡張できる。</li>
                    <li>距離空間は正規であり、T4 ⟹ T3.5 ⟹ T3 ⟹ T2 ⟹ T1 ⟹ T0 の包含関係が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
