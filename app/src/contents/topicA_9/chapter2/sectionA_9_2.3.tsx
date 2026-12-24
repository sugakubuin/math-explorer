import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OptimalityAndCycling() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">単体法は、縮小費用係数がすべて 0 以上になったところで止まり、その基底実行可能解を最適解として答える手続きでした。しかし、この手続きが本当に正しいか、つまり、止まったときの解が最適か、そもそも有限回で止まるか、という 2 点は、まだ確かめていません。</p>

            <p className="leading-relaxed">この節では、まず停止条件の正しさを証明します。次に、基底実行可能解が退化していると、同じ基底に戻る無限ループ（サイクル）が起こり得ることを説明し、それを防ぐブランドの規則が有限回で止まることを証明します。最後に、これらを組み合わせて、線形計画法の基本定理、すなわち、LP は実行不可能、非有界、最適解をもつ、のいずれか 1 つだけになるという定理を示します。第1章で先送りにした、最適解の存在の主張です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最適性の判定</h2>

            <p className="leading-relaxed">Lemma 2.1-1 の第 2 式は、目的関数が、基底解での値に、縮小費用係数と非基底変数の積の和を足したものであることを教えてくれます。非基底変数は 0 以上なので、縮小費用係数がすべて 0 以上ならば、基底解より小さい値はとれません。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (最適性の判定)">
                <p>標準形の LP で、基底 <InlineMath math="B" /> の基底実行可能解を <InlineMath math="x^{B}" /> とする。すべての非基底変数 <InlineMath math="j" /> について、次が成り立つとする。</p>
                <BlockMath math="\bar{c}_j \ge 0" />
                <p>このとき、<InlineMath math="x^{B}" /> は最適解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行可能な任意の <InlineMath math="x" /> をとる。Lemma 2.1-1 の第 2 式により、次が成り立つ。</p>
                <BlockMath math="c^{\top} x = c^{\top} x^{B} + \sum_{j \notin B} \bar{c}_j x_j" />
                <p className="mt-2">ここで <InlineMath math="x_j \ge 0" /> と <InlineMath math="\bar{c}_j \ge 0" /> から、和は 0 以上である。したがって <InlineMath math="c^{\top} x \ge c^{\top} x^{B}" /> で、<InlineMath math="x^{B}" /> は最適解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 2.1-3 の最終結果に、この判定を当てはめます。</p>

            <ContentBox type="example" title="Example 2.3-1 (最適性の確認)">
                <p>Example 2.1-3 の最終基底 <InlineMath math="B = (1, 2)" /> では、縮小費用係数は <InlineMath math="\bar{c}_3 = 3/2" />、<InlineMath math="\bar{c}_4 = 1/2" /> で、どちらも 0 以上である。よって <InlineMath math="x = (2, 3, 0, 0)^{\top}" /> は最適解で、最適値は <InlineMath math="-18" /> である。</p>
                <p className="mt-2">この 2 つの値 <InlineMath math="3/2" />、<InlineMath math="1/2" /> は、Example 1.4-1 で、目的関数の上界 18 を導くときに使った、2 本の制約にかける係数と一致している。この一致の理由は、次の章の双対理論で明らかになる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">退化とサイクル</h2>

            <p className="leading-relaxed">次に、単体法が有限回で止まるかどうかを調べます。基底実行可能解がどれも退化していない場合は、簡単に示せます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (非退化な場合の有限性)">
                <p>すべての基底実行可能解が非退化ならば、単体法は、高々 <InlineMath math="\binom{n}{m}" /> 回の反復で停止する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 回の反復で、入基底変数を <InlineMath math="j" />、<InlineMath math="u = A_B^{-1} a_j" /> とする。非退化なので、基底変数はすべて正で、比率テストの最小値 <InlineMath math="\theta = x_{i^{*}} / u_{i^{*}}" /> も正である。Proposition 2.1-1 の証明の式により、目的関数の値は <InlineMath math="\theta \bar{c}_j < 0" /> だけ変化する。すなわち、反復のたびに、目的関数の値は真に小さくなる。</p>
                <p className="mt-2">値が真に減り続けるので、同じ基底に二度戻ることはない。基底の個数は <InlineMath math="\binom{n}{m}" /> 以下なので、反復の回数も、それ以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基底実行可能解が退化していると、比率テストの最小値が 0 になることがあります。このとき、基底は入れ替わりますが、解も目的関数の値も変わりません。そのような退化した基底実行可能解は、Example 1.3-3 の問題で実際に現れます。</p>

            <ContentBox type="example" title="Example 2.3-2 (比率の同点と退化)">
                <p>Example 1.3-3 の問題（制約 <InlineMath math="x_1 + x_2 + x_5 = 5" /> を加えたもの）を、<InlineMath math="B = (3, 4, 5)" /> から、最も負の縮小費用係数 <InlineMath math="-4" /> の <InlineMath math="x_2" /> を入れて始める。1 回目の反復で、比率は <InlineMath math="8/2 = 4" />、<InlineMath math="12/2 = 6" />、<InlineMath math="5/1 = 5" /> で、<InlineMath math="x_3" /> が出る。</p>
                <p className="mt-2">基底 <InlineMath math="B = (2, 4, 5)" />、<InlineMath math="x = (0, 4, 0, 4, 1)" /> で、縮小費用係数は <InlineMath math="\bar{c}_1 = -1" /> だけが負である。第 1 列は <InlineMath math="u = (1/2, 2, 1/2)^{\top}" /> で、比率は <InlineMath math="4/(1/2) = 8" />、<InlineMath math="4/2 = 2" />、<InlineMath math="1/(1/2) = 2" /> である。最小値 2 が、<InlineMath math="x_4" /> の行と <InlineMath math="x_5" /> の行で同点になる。<InlineMath math="x_4" /> を出すと、新しい解 <InlineMath math="x = (2, 3, 0, 0, 0)" /> では、基底変数 <InlineMath math="x_5" /> が 0 になり、退化した基底実行可能解になる。</p>
                <p className="mt-2">このように、比率テストで同点が出ると、次の解は退化する。</p>
            </ContentBox>

            <p className="leading-relaxed">退化した基底実行可能解で、比率の最小値が 0 になる反復が続くと、基底だけが入れ替わり、いつかは元の基底に戻ってしまう可能性があります。このような無限ループを、<b>サイクル</b>（cycling）といいます。サイクルが起こると、単体法は永遠に止まりません。これを避けるために、入基底変数と出基底変数の選び方に、追加の規則を課します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブランドの規則</h2>

            <p className="leading-relaxed">ブランド（Bland）の規則は、候補が複数あるとき、添字の最も小さいものを選ぶという、単純な規則です。この規則を使うと、サイクルが起こらないことが証明できます。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (ブランドの規則)">
                <p>単体法の各反復で、入基底変数と出基底変数を次のように選ぶ規則を<b>ブランドの規則</b>（Bland's rule）という。</p>
                <p>(1) 入基底変数は、縮小費用係数が負の非基底変数のうち、添字が最小のものとする。</p>
                <p className="mt-2">(2) 出基底変数は、比率テストの最小値を与える基底変数のうち、添字が最小のものとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (ブランドの規則による実行)">
                <p>Example 2.3-2 と同じ問題を、<InlineMath math="B = (3, 4, 5)" /> から、ブランドの規則で解く。縮小費用係数は <InlineMath math="-3, -4" /> で、負のうち添字が最小の <InlineMath math="x_1" /> が入る。比率は <InlineMath math="8/1 = 8" />、<InlineMath math="12/3 = 4" />、<InlineMath math="5/1 = 5" /> で、<InlineMath math="x_4" /> が出る。</p>
                <p className="mt-2">基底 <InlineMath math="B = (3, 1, 5)" />、<InlineMath math="x = (4, 0, 4, 0, 1)" />、目的関数の値は <InlineMath math="-12" /> で、負の縮小費用係数は <InlineMath math="\bar{c}_2 = -2" /> だけである。第 2 列は <InlineMath math="u = (4/3, 2/3, 1/3)^{\top}" /> で、比率は <InlineMath math="4/(4/3) = 3" />、<InlineMath math="4/(2/3) = 6" />、<InlineMath math="1/(1/3) = 3" /> である。最小値 3 が <InlineMath math="x_3" /> の行と <InlineMath math="x_5" /> の行で同点になり、添字の小さい <InlineMath math="x_3" /> が出る。</p>
                <p className="mt-2">基底 <InlineMath math="B = (2, 1, 5)" /> で <InlineMath math="x = (2, 3, 0, 0, 0)" />、縮小費用係数は <InlineMath math="\bar{c}_3 = 3/2" />、<InlineMath math="\bar{c}_4 = 1/2" /> で、どちらも 0 以上なので停止する。最適値は <InlineMath math="-18" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">では、ブランドの規則でサイクルが起こらないことを証明します。証明の鍵は、サイクルの中で入ったり出たりする変数のうち、添字が最大のものに注目し、その変数が出る反復と、入る反復で、縮小費用係数の符号を比べることです。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (ブランドの規則の有限性)">
                <p>ブランドの規則に従う単体法では、サイクルは起こらない。したがって、有限回の反復で停止する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>サイクルが起こったと仮定して、矛盾を導く。サイクルの間、目的関数の値は減らず、最初と最後で同じ基底に戻るので、値は変わらない。各反復で目的関数は <InlineMath math="\theta \bar{c}_j" /> だけ変わり、<InlineMath math="\bar{c}_j < 0" /> なので、<InlineMath math="\theta = 0" /> である。よって、サイクルの間、解 <InlineMath math="x" /> は変わらない。</p>
                <p className="mt-2">サイクルの中で、あるときは基底に入り、あるときは基底から出る変数の集合を <InlineMath math="T" /> とする。<InlineMath math="T" /> の変数は、あるときは非基底なので、値は 0 である。<InlineMath math="T" /> の最大の添字を <InlineMath math="q" /> とする。</p>
                <p className="mt-2">変数 <InlineMath math="q" /> が基底から出る反復を反復 1 とし、その直前の基底を <InlineMath math="B" />、入る変数を <InlineMath math="p" />、<InlineMath math="u = A_B^{-1} a_p" />、<InlineMath math="q" /> に対応する成分を <InlineMath math="u_q" /> とする。<InlineMath math="p \in T" /> で <InlineMath math="p \ne q" /> なので、<InlineMath math="p < q" /> である。また、<InlineMath math="u_q > 0" /> である。<InlineMath math="q" /> がそのあとで再び基底に入る反復を反復 2 とし、その直前の基底を <InlineMath math="B'" />、縮小費用係数を <InlineMath math="\bar{c}'_j" /> とする。ブランドの規則の (1) により、反復 2 では次が成り立つ。</p>
                <BlockMath math="\bar{c}'_q < 0, \qquad \bar{c}'_j \ge 0 \quad (j < q,\ j \notin B')" />
                <p className="mt-2">反復 1 の移動の方向を、次の <InlineMath math="d \in \mathbb{R}^n" /> とする。</p>
                <BlockMath math="d_p = 1, \qquad d_{b_i} = -u_i, \qquad \text{その他は } 0" />
                <p className="mt-2">このとき <InlineMath math="A d = a_p - A_B u = 0" /> で、<InlineMath math="c^{\top} d = c_p - c_B^{\top} u = \bar{c}_p < 0" /> である。一方、<InlineMath math="y' = (A_{B'}^{\top})^{-1} c_{B'}" /> とおくと、<InlineMath math="\bar{c}'_j = c_j - y'^{\top} a_j" /> で、<InlineMath math="B'" /> の変数では <InlineMath math="\bar{c}'_j = 0" /> である。<InlineMath math="A d = 0" /> から <InlineMath math="y'^{\top} A d = 0" /> なので、次が成り立つ。</p>
                <BlockMath math="c^{\top} d = \sum_{j \notin B'} \bar{c}'_j d_j" />
                <p className="mt-2">左辺は負なので、右辺の和の各項が 0 以上であることを示せば、矛盾する。<InlineMath math="d_j \ne 0" /> となる <InlineMath math="j \notin B'" /> は、<InlineMath math="p" /> か、<InlineMath math="B" /> の変数である。</p>
                <p className="mt-2"><InlineMath math="j = q" /> のとき、<InlineMath math="d_q = -u_q < 0" /> かつ <InlineMath math="\bar{c}'_q < 0" /> なので、積は正である。<InlineMath math="j = p" /> のとき、<InlineMath math="d_p = 1" /> で、<InlineMath math="p < q" /> かつ <InlineMath math="p \notin B'" /> なので <InlineMath math="\bar{c}'_p \ge 0" /> であり、積は 0 以上である。</p>
                <p className="mt-2">残りは、<InlineMath math="j \in B" />、<InlineMath math="j \ne q" />、<InlineMath math="j \notin B'" /> の場合である。このとき <InlineMath math="j \in T" /> なので、<InlineMath math="j < q" /> で、<InlineMath math="x_j = 0" /> である。もし <InlineMath math="u_j > 0" /> ならば、<InlineMath math="j" /> の比率 <InlineMath math="x_j / u_j = 0" /> は、<InlineMath math="q" /> の比率 <InlineMath math="x_q / u_q = 0" /> と同じ最小値で、同点になる。ブランドの規則の (2) は、添字が最小のものを出すので、<InlineMath math="q < j" /> となり、<InlineMath math="j < q" /> に矛盾する。したがって <InlineMath math="u_j \le 0" />、すなわち <InlineMath math="d_j = -u_j \ge 0" /> である。<InlineMath math="j < q" /> で <InlineMath math="j \notin B'" /> なので <InlineMath math="\bar{c}'_j \ge 0" /> であり、積は 0 以上である。</p>
                <p className="mt-2">以上で、和の各項が 0 以上であることが分かった。これは <InlineMath math="c^{\top} d < 0" /> に矛盾する。したがって、サイクルは起こらない。基底は有限個で、同じ基底に戻らない（目的関数が真に減る反復だけで同じ基底に戻ることはない）ので、反復は有限回で停止する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形計画法の基本定理</h2>

            <p className="leading-relaxed">ブランドの規則で有限回に停止することが保証されたので、単体法を、最適解の存在の証明に使うことができます。そのためには、単体法を出発させる基底実行可能解が存在することを、先に示しておく必要があります。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (基底実行可能解の存在)">
                <p>標準形の LP（<InlineMath math="A" /> の階数は <InlineMath math="m" />）の実行可能解が存在するならば、基底実行可能解が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行可能解のうち、台 <InlineMath math="\operatorname{supp}(x) = \{ j \mid x_j > 0 \}" /> の要素数が最小のものを <InlineMath math="x" /> とする。台の列 <InlineMath math="a_j" />（<InlineMath math="j \in \operatorname{supp}(x)" />）が一次従属であると仮定する。すると、台の外で 0 の <InlineMath math="d \ne 0" /> で、<InlineMath math="A d = 0" /> となるものがある。<InlineMath math="d" /> を <InlineMath math="-d" /> に取り替えて、負の成分があるとしてよい。</p>
                <p className="mt-2"><InlineMath math="t = \min \{ x_j / (-d_j) \mid d_j < 0 \}" /> とすると、<InlineMath math="x + t d" /> は <InlineMath math="A (x + t d) = b" /> を満たし、<InlineMath math="d_j \ge 0" /> の成分は減らず、<InlineMath math="d_j < 0" /> の成分は <InlineMath math="t" /> の定義から 0 以上なので、実行可能である。最小値を与える成分は 0 になるので、台は真に小さくなる。これは <InlineMath math="x" /> の選び方に矛盾する。</p>
                <p className="mt-2">したがって、台の列は一次独立である。<InlineMath math="A" /> の階数は <InlineMath math="m" /> なので、これに列を加えて、<InlineMath math="m" /> 本の一次独立な列、すなわち基底 <InlineMath math="B" /> にできる。<InlineMath math="x" /> の台は <InlineMath math="B" /> に含まれるので、<InlineMath math="x" /> は基底 <InlineMath math="B" /> の基底実行可能解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、第1章で残していた「下に有界な LP は最適解をもつ」ことと、「非有界ならばその方向がある」ことを、一度に証明できます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (線形計画法の基本定理)">
                <p>標準形の LP について、次の 3 つのうち、ちょうど 1 つが成り立つ。</p>
                <p>(1) 実行可能解が存在しない。</p>
                <p className="mt-2">(2) 実行可能であり、<InlineMath math="d \ge 0" />、<InlineMath math="A d = 0" />、<InlineMath math="c^{\top} d < 0" /> となる <InlineMath math="d" /> が存在する。このとき LP は非有界である。</p>
                <p className="mt-2">(3) 最適解が存在する。このとき、基底実行可能解であるような最適解が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行可能解が存在するとする。Lemma 2.3-1 により、基底実行可能解が存在するので、これを初期解として、ブランドの規則で単体法を実行する。Theorem 2.3-1 により、有限回で停止する。停止の仕方は、次の 2 通りである。</p>
                <p className="mt-2">縮小費用係数がすべて 0 以上で停止したとき、Proposition 2.3-1 により、そのときの基底実行可能解は最適解である。よって (3) が成り立つ。</p>
                <p className="mt-2">ある入基底変数 <InlineMath math="j" /> について <InlineMath math="u = A_B^{-1} a_j \le 0" /> で停止したとき、Proposition 2.1-1 (1) により、LP は非有界である。実際、<InlineMath math="d_j = 1" />、<InlineMath math="d_{b_i} = -u_i \ge 0" />、その他を 0 とすると、<InlineMath math="d \ge 0" />、<InlineMath math="A d = 0" />、<InlineMath math="c^{\top} d = \bar{c}_j < 0" /> である。よって (2) が成り立つ。</p>
                <p className="mt-2">最後に、3 つが同時には成り立たないことを示す。(1) は実行可能性に反するので、(2) や (3) と両立しない。(2) のとき、Proposition 1.4-2 により、LP は非有界で、最適解をもたないので、(3) とも両立しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非有界になる場合を、小さな例で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-4 (非有界な LP)">
                <p>最小化 <InlineMath math="-x_1" />、制約 <InlineMath math="x_1 - x_2 = 1" />、<InlineMath math="x \ge 0" /> を考える。<InlineMath math="x = (1, 0)^{\top}" /> は、基底 <InlineMath math="B = (1)" /> の基底実行可能解である。<InlineMath math="c_B = -1" />、<InlineMath math="A_B = 1" /> なので、<InlineMath math="x_2" /> の縮小費用係数は <InlineMath math="\bar{c}_2 = 0 - (-1)(1)(-1) = -1 < 0" /> で、<InlineMath math="u = A_B^{-1} a_2 = -1 \le 0" /> である。</p>
                <p className="mt-2">単体法は、非有界と判定して停止する。実際、<InlineMath math="d = (1, 1)^{\top}" /> は <InlineMath math="d \ge 0" />、<InlineMath math="A d = 0" />、<InlineMath math="c^{\top} d = -1 < 0" /> を満たし、<InlineMath math="x + t d" /> の目的関数の値は <InlineMath math="-1 - t \to -\infty" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、第1章の残りの問題が解決しました。実際の計算に使われる単体法の実装は、ブランドの規則そのものではなく、その他の規則が使われます。サイクルの実例や、実用上の扱いについて、補足します。</p>

            <ContentBox type="remark" title="サイクルの実例と実際の実装">
                <p>サイクルが実際に起こる例は、ビール（Beale）が 1955 年に与えた、7 変数 3 制約の問題が有名で、特定の規則（最も負の縮小費用係数を選ぶ規則など）では、6 回の退化反復のあとに、元の基底に戻ります。ただし、実用上の問題で、サイクルが起こることは、きわめてまれです。</p>
                <p className="mt-2">ブランドの規則は、有限性が簡単に証明できる点で理論的に重要ですが、実際の計算では、反復の回数が多くなりがちです。そのため、実装では、通常は最も負の縮小費用係数を選ぶ規則などを使い、退化が長く続くときだけ、右辺をわずかに摂動（せつどう）する方法や、辞書式の規則（lexicographic rule）に切り替えるのが一般的です。</p>
            </ContentBox>

            <p className="leading-relaxed">単体法の有限性と最適解の存在が証明できたので、残る問題は、出発点となる基底実行可能解を、どうやって見つけるかです。次の節で、この初期解を求める方法を調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>縮小費用係数がすべて 0 以上の基底実行可能解は、最適解である。</li>
                    <li>非退化ならば、反復のたびに目的関数が真に減るので、単体法は有限回で停止する。退化していると、サイクルが起こり得る。</li>
                    <li>ブランドの規則（添字が最小のものを選ぶ）では、サイクルは起こらず、単体法は有限回で停止する。</li>
                    <li>線形計画法の基本定理：LP は、実行不可能、非有界、最適解をもつ、のうち、ちょうど 1 つが成り立つ。最適解があれば、基底実行可能解でもとれる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
