import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NumberProblems() {
    const th = 'border border-slate-300 dark:border-slate-600 px-2 py-1';
    const td = 'border border-slate-300 dark:border-slate-600 px-2 py-1 text-center';
    const rows: { label: string; cells: string }[] = [
        { label: 'R_0', cells: '1000000000' },
        { label: 'R_1', cells: '1001000000' },
        { label: 'R_2', cells: '1001000000' },
        { label: 'R_3', cells: '1001100100' },
        { label: 'R_4', cells: '1001100100' },
        { label: 'R_5', cells: '1001110111' },
        { label: 'R_6', cells: '1011111111' },
    ];
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、グラフを入力とする問題を扱いました。この節では、入力が数の集まりである問題を調べます。部分和問題、分割問題、ナップサック問題は、日常の「ちょうど払う」「同じ重さに分ける」「限られた袋に詰める」といった状況を、そのまま数学にしたものです。</p>

            <p className="leading-relaxed">これらの問題は、NP 完全でありながら、入力の数が小さければ、効率よく解けるという、独特の性質をもちます。「数の大きさ」と「数を書くのに必要な長さ」の違いが、この性質の源です。数が 2 進法で書かれているとき、長さが 1 増えると、数の大きさは 2 倍になります。この節の後半で、この違いを、擬多項式時間という言葉で整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分和問題と分割問題</h2>

            <p className="leading-relaxed">最初の問題は、いくつかの数の中から、和がちょうど目標の値になる数を選べるか、というものです。数は 2 進法で書かれているものとします。選んだ数の集まりが、そのまま証明書になるので、この問題は NP に属します。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (部分和問題 SUBSET-SUM)">
                <p>正の整数の組 <InlineMath math="(a_1, \ldots, a_n)" /> と正の整数 <InlineMath math="T" />（目標の値）が与えられたとき、次をみたす添字の集合 <InlineMath math="I \subseteq \{1, \ldots, n\}" /> が存在するかどうかを問う問題を、<b>部分和問題（SUBSET-SUM）</b>という。</p>
                <BlockMath math="\sum_{i \in I} a_i = T" />
                <p>このような <InlineMath math="I" /> が存在する入力 <InlineMath math="(a_1, \ldots, a_n, T)" /> の全体を、言語 SUBSET-SUM とみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (部分和の例)">
                <p>集合 <InlineMath math="\{3, 34, 4, 12, 5, 2\}" /> について、目標の値 <InlineMath math="T = 9" /> とする。<InlineMath math="4 + 5 = 9" /> なので、<InlineMath math="I = \{3, 5\}" />（3 番目の数 4 と 5 番目の数 5）を選べば、和がちょうど 9 になる。また、<InlineMath math="3 + 4 + 2 = 9" /> でもある。</p>
                <p className="mt-2">一方、<InlineMath math="T = 30" /> のときは、34 を使うと 30 を超える。34 以外の数の和は <InlineMath math="3 + 4 + 12 + 5 + 2 = 26" /> で 30 に届かない。よって、どの部分集合も和が 30 にならず、答えは「いいえ」である。<InlineMath math="T = 1" /> も、すべての数が 2 以上なので「いいえ」である。</p>
            </ContentBox>

            <p className="leading-relaxed">部分和問題が NP 完全であることを、3SAT からの還元で示します。論理式の変数と節を、10 進法で書いた数の桁に割り当てるのが、アイデアです。数の足し算が、桁ごとの「真のリテラルの数え上げ」になるように、数を設計します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (SUBSET-SUM は NP 完全)">
                <p>SUBSET-SUM は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>選ぶ添字の集合 <InlineMath math="I" /> を証明書とすれば、和を計算して <InlineMath math="T" /> と比べることで、多項式時間で検証できる。よって SUBSET-SUM <InlineMath math="\in" /> NP である。</p>
                <p className="mt-2">3SAT <InlineMath math="\le_p" /> SUBSET-SUM を示す。3 連言標準形 <InlineMath math="\varphi" /> の変数を <InlineMath math="x_1, \ldots, x_n" />、節を <InlineMath math="C_1, \ldots, C_m" /> とする。各数を、<InlineMath math="n + m" /> 桁の 10 進数とする。左の <InlineMath math="n" /> 桁を「変数の桁」（第 <InlineMath math="i" /> 桁が <InlineMath math="x_i" /> に対応）、右の <InlineMath math="m" /> 桁を「節の桁」（第 <InlineMath math="j" /> 桁が <InlineMath math="C_j" /> に対応）とする。次の <InlineMath math="2n + 2m" /> 個の数を作る。</p>
                <p>・各変数 <InlineMath math="x_i" /> について、数 <InlineMath math="y_i" /> と <InlineMath math="z_i" /> を作る。どちらも、変数の桁の第 <InlineMath math="i" /> 桁が 1 である。<InlineMath math="y_i" /> は、リテラル <InlineMath math="x_i" /> を含む節 <InlineMath math="C_j" /> の節の桁が 1、<InlineMath math="z_i" /> は、リテラル <InlineMath math="\lnot x_i" /> を含む節 <InlineMath math="C_j" /> の節の桁が 1 である。残りの桁は 0 とする。</p>
                <p>・各節 <InlineMath math="C_j" /> について、数 <InlineMath math="g_j" /> と <InlineMath math="h_j" /> を作る（調整用の数）。どちらも、節の桁の第 <InlineMath math="j" /> 桁だけが 1 で、他の桁は 0 とする。</p>
                <p>・目標の値 <InlineMath math="T" /> は、変数の桁がすべて 1、節の桁がすべて 3 の数とする。</p>
                <p className="mt-2">どの桁も、選ぶ数の和は 5 以下である。変数の桁は、<InlineMath math="y_i" /> と <InlineMath math="z_i" /> の 2 個にだけ 1 があるので、和は 2 以下である。節の桁は、<InlineMath math="y_i" /> と <InlineMath math="z_i" /> からの 1 が、節の中のリテラルの個数以下（高々 3）、調整用の数からの 1 が高々 2 なので、和は 5 以下である。したがって、足し算で桁上がりが起きず、選んだ数の和が <InlineMath math="T" /> に等しいことは、各桁の和が <InlineMath math="T" /> の対応する桁に等しいことと同値である。</p>
                <p className="mt-2">(<InlineMath math="\varphi" /> が充足可能のとき) 割り当て <InlineMath math="\alpha" /> が <InlineMath math="\varphi" /> を充足するとする。各 <InlineMath math="i" /> について、<InlineMath math="\alpha(x_i) = 1" /> なら <InlineMath math="y_i" />、<InlineMath math="\alpha(x_i) = 0" /> なら <InlineMath math="z_i" /> を選ぶ。変数の桁の和はすべて 1 になる。節 <InlineMath math="C_j" /> の桁の和 <InlineMath math="c_j" /> は、<InlineMath math="C_j" /> の中の、真であるリテラルの種類の個数に等しく、<InlineMath math="C_j" /> が充足されているので <InlineMath math="1 \le c_j \le 3" /> である。そこで、<InlineMath math="g_j, h_j" /> のうち <InlineMath math="3 - c_j" /> 個（0 以上 2 以下）を加えれば、節の桁の和は 3 になる。よって、和が <InlineMath math="T" /> になる選び方がある。</p>
                <p className="mt-2">(和が <InlineMath math="T" /> になる選び方があるとき) 選んだ数の和が <InlineMath math="T" /> とする。変数の桁の第 <InlineMath math="i" /> 桁に 1 をもつ数は <InlineMath math="y_i" /> と <InlineMath math="z_i" /> だけで、和が 1 なので、ちょうど一方が選ばれている。<InlineMath math="y_i" /> が選ばれていれば <InlineMath math="\alpha(x_i) = 1" />、<InlineMath math="z_i" /> が選ばれていれば <InlineMath math="\alpha(x_i) = 0" /> として、割り当て <InlineMath math="\alpha" /> を定める。節の桁 <InlineMath math="j" /> の和は 3 で、調整用の数からの寄与は高々 2 なので、<InlineMath math="y_i, z_i" /> からの寄与が 1 以上ある。それは、<InlineMath math="C_j" /> のリテラルのうち、<InlineMath math="\alpha" /> で真になるものがあることを意味する。よって <InlineMath math="\alpha" /> は <InlineMath math="\varphi" /> を充足する。</p>
                <p className="mt-2">作った数は、各 <InlineMath math="n + m" /> 桁で、<InlineMath math="O((n+m)^2)" /> 桁分を、多項式時間で書ける。よって 3SAT <InlineMath math="\le_p" /> SUBSET-SUM であり、Theorem 2.1-1 と Theorem 1.3-1 (2) により、SUBSET-SUM は NP 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">変数が 2 個、節が 2 個の小さな式で、数の表を実際に作ります。桁は、左から、変数 <InlineMath math="x_1" />、変数 <InlineMath math="x_2" />、節 <InlineMath math="C_1" />、節 <InlineMath math="C_2" /> の順に並べます。</p>

            <ContentBox type="example" title="Example 2.3-2 (3SAT から SUBSET-SUM への還元の実行)">
                <p><InlineMath math="\varphi = (x_1 \lor x_2 \lor x_2) \land (\lnot x_1 \lor \lnot x_2 \lor \lnot x_2)" /> とする。節の桁を含めて 4 桁の数が、次のように 8 個できる。</p>
                <BlockMath math="\begin{aligned} y_1 &= 1010, & z_1 &= 1001 \\ y_2 &= 0110, & z_2 &= 0101 \\ g_1 &= 0010, & h_1 &= 0010 \\ g_2 &= 0001, & h_2 &= 0001 \end{aligned}" />
                <p className="mt-2">目標の値は <InlineMath math="T = 1133" /> である。割り当て <InlineMath math="(x_1, x_2) = (1, 0)" /> は <InlineMath math="\varphi" /> を充足する。<InlineMath math="y_1" /> と <InlineMath math="z_2" /> を選ぶと、和は <InlineMath math="1010 + 0101 = 1111" /> で、節の桁はどちらも 1 である。<InlineMath math="g_1, h_1, g_2, h_2" /> をすべて加えると、<InlineMath math="1111 + 0010 + 0010 + 0001 + 0001 = 1133" /> となり、目標の値に一致する。</p>
                <p className="mt-2">割り当て <InlineMath math="(1, 1)" /> は第 2 の節を偽にする。対応する <InlineMath math="y_1, y_2" /> の和は <InlineMath math="1010 + 0110 = 1120" /> で、第 2 の節の桁が 0 である。調整用の数は高々 2 しか足せないので、この桁は 3 に届かない。割り当て <InlineMath math="(0, 0)" /> も、第 1 の節の桁が 0 になり、同じ理由で届かない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の問題は、部分和問題の特別な場合に見えます。数の集まりを、和が等しい 2 つの組に分けられるか、という問題です。目標の値を、全体の和の半分に固定したものです。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (分割問題 PARTITION)">
                <p>正の整数の組 <InlineMath math="(a_1, \ldots, a_n)" /> が与えられたとき、次をみたす添字の集合 <InlineMath math="I \subseteq \{1, \ldots, n\}" /> が存在するかどうかを問う問題を、<b>分割問題（PARTITION）</b>という。</p>
                <BlockMath math="\sum_{i \in I} a_i = \sum_{i \notin I} a_i" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (数の集まりを 2 組に分ける)">
                <p>数の組 <InlineMath math="(3, 1, 1, 2, 2, 1)" /> の和は 10 で、半分は 5 である。<InlineMath math="3 + 2 = 5" /> なので、<InlineMath math="\{3, 2\}" /> と、残りの <InlineMath math="\{1, 1, 2, 1\}" /> に分けると、どちらの和も 5 になる。答えは「はい」である。</p>
                <p className="mt-2">一方、<InlineMath math="(1, 2, 4)" /> は、和が 7 で奇数なので、等しい 2 組に分けられない。<InlineMath math="(2, 3, 7)" /> は、和が 12 で半分は 6 だが、部分集合の和は 0, 2, 3, 5, 7, 9, 10, 12 のどれかで、6 にならない。どちらも「いいえ」である。</p>
            </ContentBox>

            <p className="leading-relaxed">分割問題が NP 完全であることは、部分和問題に、2 つの数を加えて示します。加える数は、目標の値 <InlineMath math="T" /> と、全体の和 <InlineMath math="S" /> から決めます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (PARTITION は NP 完全)">
                <p>PARTITION は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>選ぶ添字の集合 <InlineMath math="I" /> を証明書とすれば、2 つの和を計算して比べることで、多項式時間で検証できる。よって PARTITION <InlineMath math="\in" /> NP である。</p>
                <p className="mt-2">SUBSET-SUM <InlineMath math="\le_p" /> PARTITION を示す。入力 <InlineMath math="(a_1, \ldots, a_n, T)" /> について、<InlineMath math="S = a_1 + \cdots + a_n" /> とおく。<InlineMath math="T > S" /> ならば、和が <InlineMath math="T" /> になる部分集合はないので、PARTITION の答えが「いいえ」の入力 <InlineMath math="(1)" />（和が奇数）を出力する。<InlineMath math="T \le S" /> ならば、次の入力を出力する。</p>
                <BlockMath math="(a_1, \ldots, a_n,\ S + T,\ 2S - T)" />
                <p className="mt-2"><InlineMath math="T \le S" /> なので <InlineMath math="2S - T \ge S > 0" /> で、すべての数は正の整数である。全体の和は <InlineMath math="S + (S + T) + (2S - T) = 4S" /> で、半分は <InlineMath math="2S" /> である。</p>
                <p className="mt-2">和が <InlineMath math="T" /> になる添字の集合 <InlineMath math="I" /> があるとする。<InlineMath math="I" /> の数と、最後の数 <InlineMath math="2S - T" /> を合わせた組の和は <InlineMath math="T + (2S - T) = 2S" /> である。残りの数の和は <InlineMath math="(S - T) + (S + T) = 2S" /> で、等しく分けられる。</p>
                <p className="mt-2">逆に、和が等しい 2 組に分けられたとする。どちらの組の和も <InlineMath math="2S" /> である。追加した 2 つの数の和は <InlineMath math="3S > 2S" /> なので、同じ組には入らない。<InlineMath math="2S - T" /> を含む組を考えると、この組は、<InlineMath math="S + T" /> を含まず、元の数のうちのいくつか（添字の集合 <InlineMath math="I" />）を含み、<InlineMath math="\displaystyle (2S - T) + \sum_{i \in I} a_i = 2S" /> より、<InlineMath math="\displaystyle \sum_{i \in I} a_i = T" /> である。</p>
                <p className="mt-2">この変換は、多項式時間で計算できる。よって SUBSET-SUM <InlineMath math="\le_p" /> PARTITION であり、Theorem 2.3-1 と Theorem 1.3-1 (2) により、PARTITION は NP 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ナップサック問題と擬多項式時間</h2>

            <p className="leading-relaxed">もう 1 つの数の問題は、ナップサック問題です。重さと価値をもつ品物から、容量の限られた袋に詰める品物を選び、価値の合計をできるだけ大きくする問題で、最適化の問題ですが、判定の問題として、価値の目標を与える形にします。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (ナップサック問題 KNAPSACK の判定版)">
                <p>正の整数の組 <InlineMath math="(w_1, v_1), \ldots, (w_n, v_n)" />（品物の重さと価値）と、正の整数 <InlineMath math="W" />（容量）、<InlineMath math="V" />（価値の目標）が与えられたとき、次の 2 つをみたす添字の集合 <InlineMath math="I \subseteq \{1, \ldots, n\}" /> が存在するかどうかを問う問題を、<b>ナップサック問題（KNAPSACK）の判定版</b>という。</p>
                <BlockMath math="\sum_{i \in I} w_i \le W, \qquad \sum_{i \in I} v_i \ge V" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (ナップサック問題の判定)">
                <p>4 個の品物の（重さ，価値）を <InlineMath math="(2, 3),\ (3, 4),\ (4, 5),\ (5, 6)" />、容量を <InlineMath math="W = 5" /> とする。<InlineMath math="V = 7" /> のとき、品物 1 と品物 2 を選べば、重さは <InlineMath math="2 + 3 = 5 \le 5" />、価値は <InlineMath math="3 + 4 = 7 \ge 7" /> で、答えは「はい」である。</p>
                <p className="mt-2"><InlineMath math="V = 8" /> のときは、重さが 5 以下の選び方が、品物 1 だけ（価値 3）、品物 2 だけ（4）、品物 3 だけ（5）、品物 4 だけ（6）、品物 1 と 2（7）しかなく、最大の価値は 7 である。よって答えは「いいえ」である。</p>
            </ContentBox>

            <p className="leading-relaxed">ナップサック問題が NP 完全であることは、重さと価値を、部分和問題の数に等しくおくことで、すぐに示せます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (KNAPSACK は NP 完全)">
                <p>KNAPSACK の判定版は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>選ぶ添字の集合 <InlineMath math="I" /> を証明書とすれば、重さの和と価値の和を計算して、多項式時間で検証できる。よって NP に属する。</p>
                <p className="mt-2">SUBSET-SUM <InlineMath math="\le_p" /> KNAPSACK を示す。入力 <InlineMath math="(a_1, \ldots, a_n, T)" /> に対して、各品物の重さと価値を、ともに <InlineMath math="a_i" /> とし、<InlineMath math="W = V = T" /> とした入力を出力する。このとき、<InlineMath math="\displaystyle \sum_{i \in I} a_i \le T" /> かつ <InlineMath math="\displaystyle \sum_{i \in I} a_i \ge T" /> であることは、<InlineMath math="\displaystyle \sum_{i \in I} a_i = T" /> と同値である。よって還元になり、Theorem 2.3-1 と Theorem 1.3-1 (2) により、KNAPSACK は NP 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ところが、数が小さければ、部分和問題は効率よく解けます。この「数の大きさ」に対する計算量を、定式化します。入力に数が含まれる問題では、入力の長さ（数を 2 進法で書いたときの桁数の合計）と、入力に含まれる数の大きさを、区別して考えます。</p>

            <ContentBox type="definition" title="Definition 2.3-4 (擬多項式時間アルゴリズム)">
                <p>入力 <InlineMath math="x" /> に整数が含まれる問題を考える。<InlineMath math="|x|" /> を、<InlineMath math="x" /> を 2 進法で書いたときの長さ、<InlineMath math="\mathrm{Num}(x)" /> を、<InlineMath math="x" /> に含まれる整数の絶対値の最大値とする。ある多項式 <InlineMath math="p" /> があって、すべての入力 <InlineMath math="x" /> について、アルゴリズムの実行時間が次をみたすとき、このアルゴリズムを<b>擬多項式時間（pseudo-polynomial time）</b>のアルゴリズムという。</p>
                <BlockMath math="\text{実行時間} \le p\bigl(|x|,\ \mathrm{Num}(x)\bigr)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-5 (長さと大きさの区別)">
                <p>整数 <InlineMath math="N" /> が素数かどうかを、<InlineMath math="2" /> から <InlineMath math="\lfloor \sqrt{N} \rfloor" /> までの数で割って調べる方法（試し割り）は、高々 <InlineMath math="\sqrt{N}" /> 回の割り算で終わる。これは <InlineMath math="\mathrm{Num}(N) = N" /> の多項式で押さえられるので、擬多項式時間である。しかし、入力の長さ <InlineMath math="\ell = |N|" /> に対しては、<InlineMath math="\sqrt{N} \approx 2^{\ell/2}" /> 回で、<InlineMath math="\ell" /> の指数関数であり、多項式時間ではない。</p>
                <p className="mt-2">たとえば <InlineMath math="N = 2^{61} - 1" /> は 61 ビットの数だが、試し割りでは約 <InlineMath math="1.5 \times 10^9" /> 回の割り算が必要になる。入力の長さは 61 でも、必要な計算量は、長さの指数になる。</p>
            </ContentBox>

            <p className="leading-relaxed">部分和問題の目標の値 <InlineMath math="T" /> が小さいときは、「作れる和」を表にして、順に埋めていく動的計画法で、多項式時間で解けます。表の大きさが <InlineMath math="n" /> と <InlineMath math="T" /> の積になるのがポイントです。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (SUBSET-SUM の擬多項式時間アルゴリズム)">
                <p>SUBSET-SUM は、<InlineMath math="O(nT)" /> 回の基本演算（加算と比較）で解ける。特に、擬多項式時間のアルゴリズムがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>0 以上 <InlineMath math="n" /> 以下の整数 <InlineMath math="i" /> と、0 以上 <InlineMath math="T" /> 以下の整数 <InlineMath math="s" /> について、<InlineMath math="R_i(s)" /> を、<InlineMath math="a_1, \ldots, a_i" /> の部分集合で、和がちょうど <InlineMath math="s" /> になるものがあるとき真、そうでないとき偽と定める。次の漸化式が成り立つ。</p>
                <BlockMath math="\begin{aligned} R_0(0) &= \text{真}, \quad R_0(s) = \text{偽}\ (s > 0) \\ R_i(s) &= R_{i-1}(s)\ \text{または}\ \bigl(s \ge a_i\ \text{かつ}\ R_{i-1}(s - a_i)\bigr) \end{aligned}" />
                <p className="mt-2"><InlineMath math="i = 0" /> のときは、空集合の和が 0 であることから明らかである。<InlineMath math="i \ge 1" /> のとき、<InlineMath math="a_1, \ldots, a_i" /> の部分集合で和が <InlineMath math="s" /> のものは、<InlineMath math="a_i" /> を含まないか、含むかのどちらかである。含まないなら、<InlineMath math="a_1, \ldots, a_{i-1}" /> の部分集合で和が <InlineMath math="s" /> のものなので、<InlineMath math="R_{i-1}(s)" /> が真である。含むなら、残りは <InlineMath math="a_1, \ldots, a_{i-1}" /> の部分集合で和が <InlineMath math="s - a_i \ge 0" /> のものなので、<InlineMath math="R_{i-1}(s - a_i)" /> が真である。逆も同様である。</p>
                <p className="mt-2">アルゴリズムは、<InlineMath math="i = 0, 1, \ldots, n" /> の順に、漸化式で <InlineMath math="R_i(0), \ldots, R_i(T)" /> を求め、<InlineMath math="R_n(T)" /> を答えとする。表の大きさは <InlineMath math="(n + 1)(T + 1)" /> で、各項の計算は定数回の演算なので、全体で <InlineMath math="O(nT)" /> 回の演算である。<InlineMath math="n \le |x|" /> かつ <InlineMath math="T \le \mathrm{Num}(x)" /> なので、擬多項式時間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 2.3-1 の数の集合で、表を実際に埋めます。表の中の 1 は <InlineMath math="R_i(s)" /> が真、0 は偽を表します。</p>

            <ContentBox type="example" title="Example 2.3-6 (動的計画法の表)">
                <p><InlineMath math="(a_1, \ldots, a_6) = (3, 34, 4, 12, 5, 2)" />、<InlineMath math="T = 9" /> とする。表は次のようになる。</p>
                <div className="overflow-x-auto my-4">
                    <table className="min-w-full text-sm border border-slate-300 dark:border-slate-600">
                        <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800">
                                <th className={th}><InlineMath math="s" /></th>
                                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(s => (
                                    <th key={s} className={th}>{s}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map(r => (
                                <tr key={r.label}>
                                    <td className={td}><InlineMath math={r.label} /></td>
                                    {Array.from(r.cells).map((c, k) => (
                                        <td key={k} className={td}>{c === '1' ? '1' : '0'}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p>34 は 9 より大きいので、<InlineMath math="R_2" /> は <InlineMath math="R_1" /> と同じであり、12 についても同様に <InlineMath math="R_4 = R_3" /> である。<InlineMath math="R_6(9)" /> は 1 なので、答えは「はい」である。</p>
                <p className="mt-2">解も、表からたどれる。<InlineMath math="R_5(9)" /> が 1 なので 2 は使わない。<InlineMath math="R_4(9)" /> は 0 で、<InlineMath math="R_4(9 - 5) = R_4(4)" /> が 1 なので、5 を使う。<InlineMath math="R_2(4)" /> は 0 で、<InlineMath math="R_2(4 - 4) = R_2(0)" /> が 1 なので 4 を使う。解は <InlineMath math="\{4, 5\}" /> である。<InlineMath math="R_6(1)" /> が 0 であることも、<InlineMath math="T = 1" /> の答えが「いいえ」であることと合っている。</p>
            </ContentBox>

            <p className="leading-relaxed">擬多項式時間のアルゴリズムがあることは、NP 完全性と矛盾しません。多項式時間とは、入力の長さの多項式であることを指しますが、<InlineMath math="T" /> は、2 進法の長さの指数になりうるからです。</p>

            <ContentBox type="remark" title="数の大きさに依存しない困難さ">
                <p>入力の数を 1 進法（数 <InlineMath math="a" /> を <InlineMath math="a" /> 個の記号の並びで書く）で表すと、擬多項式時間のアルゴリズムは、ふつうの多項式時間のアルゴリズムになります。2 進法で NP 完全な問題のうち、数が入力の長さの多項式で押さえられている場合でも、NP 完全のままであるものを、<b>強 NP 完全（strongly NP-complete）</b>な問題といいます。部分和問題と分割問題は、擬多項式時間のアルゴリズムがあるので、P と NP が異なるかぎり、強 NP 完全ではありません。一方、数を 3 組に分ける 3 分割問題（3-PARTITION）は、強 NP 完全であることが知られていて、数の大きさに頼らない困難さをもちます。</p>
                <p className="mt-2">強 NP 完全でない問題は、近似の面でも扱いやすくなることがあります。ナップサック問題の最適化版は、価値の下位の桁を切り捨てて動的計画法を使うと、任意の <InlineMath math="\varepsilon > 0" /> について、最適値の <InlineMath math="1 - \varepsilon" /> 倍以上の解を、<InlineMath math="n" /> と <InlineMath math="1/\varepsilon" /> の多項式時間で求められます。このような近似の枠組みを、<b>完全多項式時間近似スキーム</b>といいます。第 6 章で、近似アルゴリズムを詳しく扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、NP の補集合にあたる「co-NP」というクラスを定め、NP 完全とも P とも決められていない問題を、調べていきます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分和問題は、3SAT の変数と節を 10 進法の桁に割り当てて還元でき、NP 完全である（Theorem 2.3-1）。</li>
                    <li>分割問題は、部分和問題に <InlineMath math="S + T" /> と <InlineMath math="2S - T" /> の 2 つの数を加えて還元でき（Proposition 2.3-1）、ナップサック問題は、重さと価値を等しくして還元でき（Proposition 2.3-2）、どちらも NP 完全である。</li>
                    <li>実行時間が、入力の長さと数の大きさの多項式で押さえられるアルゴリズムを、擬多項式時間という（Definition 2.3-4）。部分和問題は動的計画法で <InlineMath math="O(nT)" /> 回の演算で解ける（Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
