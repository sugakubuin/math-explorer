import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_4_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">分割の個数だけ既約表現があることは分かっています。そこで、分割 <InlineMath math="\lambda" /> ごとに、具体的な既約表現を作ることを目指します。出発点は、行の中の順序を忘れた盤の置換表現です。この置換表現は可約ですが、その中の特定の部分空間が、求める既約表現になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">タブロイドと置換加群</h2>

            <p className="leading-relaxed">盤の行の中で数を並べ替えても区別しないことにします。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (タブロイドと置換加群)">
                <p>形 <InlineMath math="\lambda" /> の盤 <InlineMath math="T" /> に対し、各行の数の集合だけを記録したものを <InlineMath math="\{T\}" /> と書き、<b>タブロイド</b>（tabloid）という。形 <InlineMath math="\lambda" /> のタブロイドを基底とする <InlineMath math="S_n" /> の置換表現を <InlineMath math="M^{\lambda}" /> と書く。作用は <InlineMath math="\sigma \{T\} = \{\sigma T\}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (自然な置換表現)">
                <p><InlineMath math="\lambda = (n-1, 1)" /> のタブロイドは、第2行の数 <InlineMath math="j" /> で決まる。よって <InlineMath math="M^{(n-1,1)}" /> は、<InlineMath math="\{1, \ldots, n\}" /> の置換表現である。<InlineMath math="M^{(n)}" /> は自明表現、<InlineMath math="M^{(1^n)}" /> は正則表現である。</p>
            </ContentBox>

            <p className="leading-relaxed">置換加群の中に、列の入れ替えに関して交代的な元を作ります。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (スペヒト加群)">
                <p>盤 <InlineMath math="T" /> の各行の集合を保つ置換の群を行群 <InlineMath math="R_T" />、各列の集合を保つ置換の群を列群 <InlineMath math="C_T" /> という。</p>
                <BlockMath math="b_T = \sum_{\sigma \in C_T} \mathrm{sgn}(\sigma) \, \sigma" />
                <p className="mt-2">とおき、<InlineMath math="e_T = b_T \{T\}" /> を<b>ポリタブロイド</b>（polytabloid）という。<InlineMath math="e_T" /> たちが張る <InlineMath math="M^{\lambda}" /> の部分空間 <InlineMath math="S^{\lambda}" /> を<b>スペヒト加群</b>（Specht module）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (形が2と1の場合)">
                <p>第2行の数が <InlineMath math="j" /> のタブロイドを <InlineMath math="v_j" /> と書く。第1行が <InlineMath math="1\,2" />、第2行が <InlineMath math="3" /> の盤 <InlineMath math="T" /> では <InlineMath math="C_T = \{e, (1\,3)\}" /> だから <InlineMath math="e_T = v_3 - v_1" /> である。他の盤でも <InlineMath math="v_i - v_j" /> の形になるので、<InlineMath math="S^{(2,1)}" /> は係数の和が <InlineMath math="0" /> の部分空間であり、<InlineMath math="2" /> 次の既約表現 <InlineMath math="W" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\sigma b_T \sigma^{-1} = b_{\sigma T}" /> より <InlineMath math="\sigma e_T = e_{\sigma T}" /> となるので、<InlineMath math="S^{\lambda}" /> は不変部分空間で、1つの <InlineMath math="e_T" /> から生成されます。</p>

            <ContentBox type="example" title="Example 4.2-3 (両端の分割)">
                <p><InlineMath math="\lambda = (n)" /> では <InlineMath math="C_T" /> が自明で、<InlineMath math="S^{(n)}" /> は自明表現である。<InlineMath math="\lambda = (1^n)" /> では <InlineMath math="C_T = S_n" /> で、<InlineMath math="e_T" /> は符号を掛けて移り合うので、<InlineMath math="S^{(1^n)}" /> は符号表現である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペヒト加群の既約性</h2>

            <p className="leading-relaxed"><InlineMath math="b_T" /> が他のタブロイドにどう働くかが、すべての鍵です。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (列の交代和の作用)">
                <p><InlineMath math="T" /> を形 <InlineMath math="\lambda" />、<InlineMath math="S" /> を形 <InlineMath math="\mu" /> の盤とする。</p>
                <p className="mt-2">(1) <InlineMath math="b_T \{S\} \neq 0" /> ならば <InlineMath math="\lambda \trianglerighteq \mu" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\lambda = \mu" /> ならば、<InlineMath math="b_T \{S\}" /> は <InlineMath math="0" /> か <InlineMath math="\pm e_T" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b_T \{S\} \neq 0" /> とする。<InlineMath math="a, b" /> が <InlineMath math="S" /> の同じ行にあり、<InlineMath math="T" /> の同じ列にあるとすると、<InlineMath math="\tau = (a\,b) \in C_T" /> は <InlineMath math="\tau \{S\} = \{S\}" /> を満たす。<InlineMath math="C_T" /> を <InlineMath math="\langle \tau \rangle" /> の剰余類に分けると <InlineMath math="b_T = \beta (1 - \tau)" /> の形になり、<InlineMath math="b_T \{S\} = 0" /> となって矛盾する。よって <InlineMath math="S" /> の各行の数は <InlineMath math="T" /> の異なる列にあり、Lemma 4.1-1 から (1) が従う。</p>
                <p className="mt-2">(2) では、<InlineMath math="S" /> の第1行は <InlineMath math="T" /> の各列からちょうど1個の数を含む。列の中の入れ替えでそれらを第1行に移し、残りの行に同じ操作を繰り返すと、<InlineMath math="\sigma \in C_T" /> で <InlineMath math="\{S\} = \sigma \{T\}" /> となるものが得られる。このとき <InlineMath math="b_T \{S\} = b_T \sigma \{T\} = \mathrm{sgn}(\sigma) e_T" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="M^{\lambda}" /> に、タブロイドを正規直交基底とする内積を入れます。この内積は <InlineMath math="S_n" /> で不変です。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ジェームズの部分加群定理)">
                <p><InlineMath math="U \subset M^{\lambda}" /> を不変部分空間とする。このとき、<InlineMath math="S^{\lambda} \subset U" /> か、<InlineMath math="U \subset (S^{\lambda})^{\perp}" /> のいずれかが成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in U" /> と形 <InlineMath math="\lambda" /> の盤 <InlineMath math="T" /> に対し、Lemma 4.2-1 (2) を線形に延長して <InlineMath math="b_T u = c \, e_T" /> となる。ある <InlineMath math="u, T" /> で <InlineMath math="c \neq 0" /> ならば <InlineMath math="e_T \in U" /> であり、<InlineMath math="e_T" /> は <InlineMath math="S^{\lambda}" /> を生成するので <InlineMath math="S^{\lambda} \subset U" /> である。そうでなければ、<InlineMath math="b_T" /> は内積に関して自己随伴だから</p>
                <BlockMath math="\langle u, e_T \rangle = \langle u, b_T \{T\} \rangle = \langle b_T u, \{T\} \rangle = 0" />
                <p className="mt-2">となり、<InlineMath math="U \subset (S^{\lambda})^{\perp}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">部分加群定理は、置換加群のどんな不変部分空間も、スペヒト加群を基準にして二者択一になることを述べています。既約性はここから直ちに出ます。残るのは、異なる分割が異なる表現を与えることで、そのために次の命題を使います。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (支配順序と準同型)">
                <p><InlineMath math="0" /> でない <InlineMath math="S_n" />-準同型 <InlineMath math="S^{\lambda} \to M^{\mu}" /> が存在するならば、<InlineMath math="\lambda \trianglerighteq \mu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta : S^{\lambda} \to M^{\mu}" /> を <InlineMath math="(S^{\lambda})^{\perp}" /> 上 <InlineMath math="0" /> として <InlineMath math="M^{\lambda}" /> に延長すると、直交補空間は不変だから準同型である。<InlineMath math="\theta \neq 0" /> より、ある <InlineMath math="T" /> で <InlineMath math="\theta(e_T) \neq 0" /> である。</p>
                <BlockMath math="\theta(e_T) = b_T \, \theta(\{T\})" />
                <p className="mt-2">で、<InlineMath math="\theta(\{T\})" /> は形 <InlineMath math="\mu" /> のタブロイドの一次結合だから、ある <InlineMath math="S" /> で <InlineMath math="b_T \{S\} \neq 0" /> となる。Lemma 4.2-1 (1) により <InlineMath math="\lambda \trianglerighteq \mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">準同型の存在という表現の側の条件が、図形の順序という組合せの条件に翻訳されました。これで分類定理を証明する準備が整いました。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (スペヒト加群の分類)">
                <p><InlineMath math="\lambda \vdash n" /> に対する <InlineMath math="S^{\lambda}" /> は、<InlineMath math="S_n" /> の既約表現の同値類の完全な代表系である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U \subset S^{\lambda}" /> を不変部分空間で <InlineMath math="U \neq S^{\lambda}" /> とすると、定理により <InlineMath math="U \subset (S^{\lambda})^{\perp}" /> だから <InlineMath math="U = 0" /> である。<InlineMath math="e_T" /> の <InlineMath math="\{T\}" /> の係数は <InlineMath math="1" /> なので <InlineMath math="S^{\lambda} \neq 0" /> であり、既約である。</p>
                <p className="mt-2"><InlineMath math="S^{\lambda} \cong S^{\mu}" /> ならば、Proposition 4.2-1 を両方向に使って <InlineMath math="\lambda \trianglerighteq \mu" />、<InlineMath math="\mu \trianglerighteq \lambda" /> となり <InlineMath math="\lambda = \mu" /> である。個数は <InlineMath math="p(n)" /> であり、Proposition 4.1-1 により既約表現をすべて尽くす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を4次の場合に当てはめると、指標表で見た5つの表現が、5つの図形に対応します。</p>

            <ContentBox type="example" title="Example 4.2-4 (4次対称群の場合)">
                <p><InlineMath math="S_4" /> では、<InlineMath math="S^{(4)}" /> は自明表現、<InlineMath math="S^{(1^4)}" /> は符号表現、<InlineMath math="S^{(3,1)}" /> は <InlineMath math="3" /> 次の表現、<InlineMath math="S^{(2,1,1)}" /> はそれに符号を掛けたもの、<InlineMath math="S^{(2,2)}" /> は <InlineMath math="2" /> 次の表現である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤング対称子と標準基底</h2>

            <p className="leading-relaxed">スペヒト加群は、群環の左イデアルとしても表せます。ヤングが最初に与えた形です。</p>

            <ContentBox type="definition" title="Definition 4.2-3 (ヤング対称子)">
                <p>盤 <InlineMath math="T" /> に対し <InlineMath math="\displaystyle a_T = \sum_{\sigma \in R_T} \sigma" /> とし、<InlineMath math="c_T = b_T a_T \in \mathbb{C}[S_n]" /> を<b>ヤング対称子</b>（Young symmetrizer）という。</p>
            </ContentBox>

            <p className="leading-relaxed">対称子は、行の対称化を先に行い、次に列の交代化を行う操作です。小さい場合に展開してみます。</p>

            <ContentBox type="example" title="Example 4.2-5 (3次の場合)">
                <p>第1行が <InlineMath math="1\,2" />、第2行が <InlineMath math="3" /> の盤では</p>
                <BlockMath math="\begin{aligned} c_T &= (e - (1\,3))(e + (1\,2)) \\ &= e + (1\,2) - (1\,3) - (1\,3)(1\,2) \end{aligned}" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの構成が同じ表現を与えることは、次のように短く示せます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (群環の左イデアルとしての表示)">
                <p>次の <InlineMath math="\mathbb{C}[S_n]" />-加群の同型が成り立つ。</p>
                <BlockMath math="\mathbb{C}[S_n] \, c_T \cong S^{\lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x a_T" /> を <InlineMath math="x \{T\}" /> に移す写像 <InlineMath math="\mathbb{C}[S_n] a_T \to M^{\lambda}" /> は同型である。実際、両辺の基底 <InlineMath math="g a_T" /> と <InlineMath math="g \{T\}" /> は、どちらも剰余類 <InlineMath math="g R_T" /> で番号が付く。この同型は、左イデアル <InlineMath math="\mathbb{C}[S_n] b_T a_T" /> を <InlineMath math="\mathbb{C}[S_n] b_T \{T\} = \mathbb{C}[S_n] e_T = S^{\lambda}" /> に移す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、次元を決めます。そのために、ヤング図形の箱を1つ増やす操作と減らす操作を考えます。</p>

            <ContentBox type="lemma" title="Lemma 4.2-2 (上昇と下降の作用素)">
                <p>すべての分割を基底とするベクトル空間で、<InlineMath math="U \lambda" /> を <InlineMath math="\lambda" /> に箱を1つ加えて得られる分割の和、<InlineMath math="D \lambda" /> を1つ除いて得られる分割の和とする。このとき次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="DU - UD = \mathrm{id}" /> である。</p>
                <p className="mt-2">(2) 次の等式が成り立つ。</p>
                <BlockMath math="\sum_{\lambda \vdash n} (f^{\lambda})^2 = n!" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mu \neq \lambda" />（同じ大きさ）の係数は、<InlineMath math="DU" /> では <InlineMath math="\lambda" /> と <InlineMath math="\mu" /> の両方を含み箱が1つ多い図形の個数、<InlineMath math="UD" /> では両方に含まれ箱が1つ少ない図形の個数である。和集合と共通部分の大きさから、一方が存在することと他方が存在することは同値である。<InlineMath math="\mu = \lambda" /> の係数の差は、加えられる箱の個数と除ける箱の個数の差で、<InlineMath math="1" /> である。</p>
                <p className="mt-2">(2) 標準盤は、空の図形から箱を1つずつ加える列と対応するので、<InlineMath math="\displaystyle U^n \emptyset = \sum_{\lambda} f^{\lambda} \lambda" />、<InlineMath math="D^n \lambda = f^{\lambda} \emptyset" /> である。(1) と <InlineMath math="D \emptyset = 0" /> から <InlineMath math="D U^n \emptyset = n U^{n-1} \emptyset" /> となり、繰り返すと <InlineMath math="D^n U^n \emptyset = n! \, \emptyset" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一次独立性だけでは次元の下からの評価しか得られません。上からの評価には、前の定理で得た「既約表現はこれで全部」という事実と、次元の2乗和の公式を使います。</p>

            <ContentBox type="theorem" title="Theorem 4.2-3 (標準基底定理)">
                <p><InlineMath math="\{ e_T \mid T \text{ は形 } \lambda \text{ の標準盤} \}" /> は <InlineMath math="S^{\lambda}" /> の基底である。特に次が成り立つ。</p>
                <BlockMath math="\dim S^{\lambda} = f^{\lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2つのタブロイドは、行の異なる最大の数について、それがより上の行にある方を小さいとして順序を付ける。<InlineMath math="T" /> を標準盤とし、<InlineMath math="\sigma \in C_T" />、<InlineMath math="\sigma \neq e" /> とする。<InlineMath math="\sigma" /> が動かす最大の数を <InlineMath math="i" /> とする。列の中で <InlineMath math="i" /> より下の数は <InlineMath math="i" /> より大きく、固定されるので、<InlineMath math="\sigma T" /> で <InlineMath math="i" /> は上の行に移る。よって <InlineMath math="\sigma \{T\}" /> は <InlineMath math="\{T\}" /> より小さい。したがって <InlineMath math="e_T" /> に現れる最大のタブロイドは <InlineMath math="\{T\}" />（係数 <InlineMath math="1" />）である。標準盤が異なればタブロイドも異なるので、<InlineMath math="e_T" /> たちは一次独立で、<InlineMath math="\dim S^{\lambda} \geq f^{\lambda}" /> である。</p>
                <p className="mt-2">Theorem 4.2-2 と Theorem 1.5-1 により <InlineMath math="\displaystyle \sum_{\lambda} (\dim S^{\lambda})^2 = n!" /> であり、Lemma 4.2-2 (2) と比べると、すべての <InlineMath math="\lambda" /> で等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明は、下からの評価と2乗和の一致という2つの情報で、次元を一度に決定しています。</p>

            <ContentBox type="example" title="Example 4.2-6 (3次対称群の次元)">
                <p><InlineMath math="n = 3" /> では <InlineMath math="f^{(3)} = 1" />、<InlineMath math="f^{(2,1)} = 2" />、<InlineMath math="f^{(1,1,1)} = 1" /> で、<InlineMath math="1 + 4 + 1 = 6 = 3!" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、対称群の既約表現がすべて構成でき、次元は標準盤の個数であることが分かりました。次の節では、この個数を、数え上げをせずに求める公式を示します。</p>

            <ContentBox type="remark" title="係数が整数であること">
                <p><InlineMath math="e_T" /> への置換の作用は、整数係数で標準基底の一次結合になります。したがって、対称群の既約表現は、すべて有理数体上で実現でき、指標の値は整数です。整数係数の構成は、標数 <InlineMath math="p" /> の体に還元できるので、対称群のモジュラー表現の研究でも出発点になります。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、対称群の表現は、分割という組合せの対象と完全に対応しました。指標を使わずに、表現そのものを構成できたことが、この方法の利点です。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="M^{\lambda}" /> はタブロイドの置換表現で、<InlineMath math="S^{\lambda}" /> はポリタブロイドが張る部分表現である。</li>
                    <li><InlineMath math="S^{\lambda}" />（<InlineMath math="\lambda \vdash n" />）は、<InlineMath math="S_n" /> の既約表現をすべて与える（Theorem 4.2-2）。</li>
                    <li><InlineMath math="S^{\lambda} \cong \mathbb{C}[S_n] c_T" /> である。</li>
                    <li>標準盤のポリタブロイドは基底であり、<InlineMath math="\dim S^{\lambda} = f^{\lambda}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
