import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ComplexityAndApplication() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.3 で互除法が必ず停止することを示しましたが、その証明から得られる回数の上限は <InlineMath math="b" /> 回で、とても粗いものでした。本節では、互除法が実際にはずっと速く、割り算の回数が <InlineMath math="b" /> の桁数に比例する程度で済むことを証明します。最悪の場合を与えるのがフィボナッチ数列であるという意外なつながりが、証明の鍵になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ステップ数とフィボナッチ数列</h2>

            <p>
                互除法の速さを測るために、割り算の回数に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (互除法のステップ数)">
                <p><InlineMath math="a > b > 0" /> に Theorem 1.3-2 の互除法を適用したとき、余りが <InlineMath math="0" /> になるまでに行う割り算の回数、すなわち <InlineMath math="r_{n+1} = 0" /> となる <InlineMath math="n" /> を、互除法の<b>ステップ数</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (ステップ数の計算)">
                <p>(1) Example 1.3-3 の <InlineMath math="\gcd(252, 105)" /> の計算では割り算を <InlineMath math="3" /> 回行ったので、ステップ数は <InlineMath math="3" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="b \mid a" /> のときは最初の割り算で余りが <InlineMath math="0" /> になるので、ステップ数は <InlineMath math="1" /> である。例えば <InlineMath math="(a, b) = (12, 4)" /> では <InlineMath math="12 = 4 \times 3 + 0" /> で終わる。</p>

            </ContentBox>

            <p>
                ステップ数が大きくなるのは、商が小さく、余りがなかなか減らない場合です。商がいつも <InlineMath math="1" /> になる例として、次の数列が現れます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 (フィボナッチ数列)">
                <BlockMath math="F_1 = F_2 = 1, \quad F_{n+2} = F_{n+1} + F_n \quad (n \geq 1)" />
                <p className="mt-2">で定まる数列 <InlineMath math="(F_n)" /> を<b>フィボナッチ数列（Fibonacci sequence）</b>といい、<InlineMath math="F_n" /> を<b>フィボナッチ数</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (フィボナッチ数と互除法)">
                <p>(1) 漸化式から順に計算すると、<InlineMath math="F_1, \ldots, F_{12}" /> は</p>
                <BlockMath math="1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="(F_6, F_5) = (8, 5)" /> に互除法を適用すると</p>
                <BlockMath math="\begin{aligned} 8 &= 5 \times 1 + 3 \\ 5 &= 3 \times 1 + 2 \\ 3 &= 2 \times 1 + 1 \\ 2 &= 1 \times 2 + 0 \end{aligned}" />
                <p className="mt-2">となり、ステップ数は <InlineMath math="4" />、最大公約数は <InlineMath math="1" /> である。余りに <InlineMath math="3, 2, 1" /> とフィボナッチ数が順に現れている。</p>

            </ContentBox>

            <p>
                (2) で観察したことは一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (隣り合うフィボナッチ数の互除法)">
                <p><InlineMath math="n \geq 2" /> のとき、<InlineMath math="(F_{n+1}, F_n)" /> に対する互除法のステップ数はちょうど <InlineMath math="n - 1" /> であり、<InlineMath math="\gcd(F_{n+1}, F_n) = 1" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。まず <InlineMath math="n \geq 3" /> のとき <InlineMath math="F_n = F_{n-1} + F_{n-2} > F_{n-1}" /> であり、<InlineMath math="n = 2" /> のとき <InlineMath math="F_3 = 2 > F_2 = 1" /> なので、<InlineMath math="n \geq 2" /> で <InlineMath math="F_{n+1} > F_n > 0" /> が成り立ち、互除法が適用できる。</p>
                <p className="mt-2"><InlineMath math="n = 2" /> のとき、<InlineMath math="(F_3, F_2) = (2, 1)" /> で <InlineMath math="2 = 1 \times 2 + 0" /> なので、ステップ数は <InlineMath math="1 = n - 1" />、最大公約数は <InlineMath math="1" /> である。</p>
                <p className="mt-2"><InlineMath math="n \geq 3" /> とし、<InlineMath math="n - 1" /> で主張が成り立つとする。<InlineMath math="F_{n+1} = F_n \times 1 + F_{n-1}" /> であり、上で見たように <InlineMath math="0 < F_{n-1} < F_n" /> なので、これが最初の割り算で、余りは <InlineMath math="F_{n-1}" /> である。以後の計算は <InlineMath math="(F_n, F_{n-1})" /> に対する互除法そのものであり、帰納法の仮定よりそのステップ数は <InlineMath math="n - 2" /> である。よって全体のステップ数は <InlineMath math="1 + (n - 2) = n - 1" /> である。また Lemma 1.3-1 と帰納法の仮定より <InlineMath math="\gcd(F_{n+1}, F_n) = \gcd(F_n, F_{n-1}) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラメの定理</h2>

            <p>
                フィボナッチ数が最悪の場合であることを正確に述べるのが次の補題です。ステップ数が多いなら、入力の数は大きくなければなりません。
            </p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (ステップ数と入力の大きさ)">
                <p><InlineMath math="a > b > 0" /> に対する互除法のステップ数が <InlineMath math="k" /> ならば</p>
                <BlockMath math="b \geq F_{k+1}, \quad a \geq F_{k+2}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。</p>
                <p className="mt-2"><InlineMath math="k = 1" /> のとき、<InlineMath math="b \geq 1 = F_2" /> であり、<InlineMath math="a > b \geq 1" /> より <InlineMath math="a \geq 2 = F_3" /> である。</p>
                <p className="mt-2"><InlineMath math="k \geq 2" /> とし、<InlineMath math="k - 1" /> で主張が成り立つとする。最初の割り算を <InlineMath math="a = bq_1 + r_1" /> とすると、ステップ数が <InlineMath math="2" /> 以上なので <InlineMath math="r_1 > 0" /> である。以後の計算は <InlineMath math="(b, r_1)" />（<InlineMath math="b > r_1 > 0" />）に対する互除法で、そのステップ数は <InlineMath math="k - 1" /> である。帰納法の仮定より <InlineMath math="r_1 \geq F_k" />、<InlineMath math="b \geq F_{k+1}" /> である。さらに <InlineMath math="a > b" /> より <InlineMath math="q_1 \geq 1" /> なので</p>
                <BlockMath math="a = bq_1 + r_1 \geq b + r_1 \geq F_{k+1} + F_k = F_{k+2}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題とフィボナッチ数の増え方を組み合わせると、ステップ数を <InlineMath math="b" /> の桁数で評価できます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ラメの定理)">
                <p><InlineMath math="a > b > 0" /> とし、<InlineMath math="b" /> の十進法での桁数を <InlineMath math="d" /> とする。このとき互除法のステップ数は <InlineMath math="5d" /> 以下である。この結果を<b>ラメの定理（Lamé's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="n \geq 2" /> について <InlineMath math="F_{n+5} > 10F_n" /> を示す。<InlineMath math="n = 2" /> のときは <InlineMath math="F_7 = 13 > 10 = 10F_2" /> である。<InlineMath math="n \geq 3" /> のときは、漸化式をくり返し使って</p>
                <BlockMath math="\begin{aligned} F_{n+5} &= F_{n+4} + F_{n+3} = 2F_{n+3} + F_{n+2} \\ &= 3F_{n+2} + 2F_{n+1} = 5F_{n+1} + 3F_n \\ &= 8F_n + 5F_{n-1} \end{aligned}" />
                <p className="mt-2">と書ける。<InlineMath math="F_n = F_{n-1} + F_{n-2}" /> と <InlineMath math="F_{n-1} \geq F_{n-2}" /> より</p>
                <BlockMath math="5F_{n-1} - 2F_n = 3F_{n-1} - 2F_{n-2} \geq F_{n-2} > 0" />
                <p className="mt-2">なので <InlineMath math="F_{n+5} > 8F_n + 2F_n = 10F_n" /> である。これを <InlineMath math="n = 5d - 3, 5d - 8, \ldots, 2" /> に順に使うと</p>
                <BlockMath math="F_{5d+2} > 10F_{5d-3} > 10^2 F_{5d-8} > \cdots > 10^d F_2 = 10^d" />
                <p className="mt-2">を得る。</p>
                <p className="mt-2">ステップ数を <InlineMath math="k" /> とし、<InlineMath math="k \geq 5d + 1" /> と仮定する。Lemma 1.4-1 とフィボナッチ数列が単調非減少であることから</p>
                <BlockMath math="b \geq F_{k+1} \geq F_{5d+2} > 10^d" />
                <p className="mt-2">となる。一方 <InlineMath math="b" /> は <InlineMath math="d" /> 桁なので <InlineMath math="b < 10^d" /> であり、矛盾する。よって <InlineMath math="k \leq 5d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この評価がどれほど正確かを、フィボナッチ数で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (評価が最良になる例)">
                <p><InlineMath math="b = 89 = F_{11}" />（<InlineMath math="2" /> 桁）、<InlineMath math="a = 144 = F_{12}" /> とする。Proposition 1.4-1 で <InlineMath math="n = 11" /> とすると、ステップ数はちょうど <InlineMath math="10" /> である。ラメの定理の上限は <InlineMath math="5 \times 2 = 10" /> なので、この場合は上限が実際に達成されている。一方、Example 1.3-3 の <InlineMath math="b = 105" />（<InlineMath math="3" /> 桁）では上限 <InlineMath math="15" /> に対してステップ数は <InlineMath math="3" /> にすぎない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">互除法の実装</h2>

            <p>
                互除法は、コンピュータで計算するのにも適した手順です。Theorem 1.3-2 の手順は、二つの変数を更新し続ける形に書き直せます。
            </p>

            <ContentBox type="example" title="Example 1.4-4 (反復型の手順の追跡)">
                <p>次の手順を考える。</p>
                <ol className="list-decimal pl-5 mt-2 space-y-1">
                    <li>二つの正の整数 <InlineMath math="a, b" /> を入力する。</li>
                    <li><InlineMath math="b \neq 0" /> である間、<InlineMath math="(a, b)" /> を <InlineMath math="(b, a \bmod b)" /> に置き換える。</li>
                    <li><InlineMath math="b = 0" /> になったときの <InlineMath math="a" /> を出力する。</li>
                </ol>
                <p className="mt-2"><InlineMath math="(a, b) = (252, 105)" /> を入力すると、<InlineMath math="252 \bmod 105 = 42" />、<InlineMath math="105 \bmod 42 = 21" />、<InlineMath math="42 \bmod 21 = 0" /> なので、変数は</p>
                <BlockMath math="(252, 105) \to (105, 42) \to (42, 21) \to (21, 0)" />
                <p className="mt-2">と変化し、<InlineMath math="21" /> が出力される。これは Example 1.3-3 の割り算の列をそのまま追ったものであり、置き換えの回数はステップ数 <InlineMath math="3" /> に等しい。また最初に <InlineMath math="a < b" /> であっても、一回目の置き換えで <InlineMath math="(b, a)" /> となるので、入力の大小を気にする必要はない。</p>

            </ContentBox>

            <p>
                ラメの定理は、互除法が単に停止するだけでなく、非常に速いことを保証しています。その意味を最後に整理します。
            </p>

            <ContentBox type="remark" title="互除法の効率と応用">
                <p>ラメの定理は1844年に発表され、アルゴリズムの計算量を数学的に解析した最初期の結果として知られています。ステップ数が桁数の <InlineMath math="5" /> 倍以下ということは、<InlineMath math="100" /> 桁の数どうしの最大公約数でも割り算 <InlineMath math="500" /> 回以内で求まることを意味します。約数を列挙する方法では <InlineMath math="10^{100}" /> 程度の候補を調べる必要があるのと比べると、その差は歴然です。この速さのおかげで、互除法は数百桁の整数を扱う暗号の計算（暗号理論）でも日常的に使われており、§5.3 の RSA 暗号でもその拡張版（§2.3）が鍵の生成に欠かせません。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「互除法の計算量と応用」の内容を、次にまとめます。次の第2章では「ベズーの等式」を学びます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>互除法の割り算の回数をステップ数といい、隣り合うフィボナッチ数 <InlineMath math="(F_{n+1}, F_n)" /> ではちょうど <InlineMath math="n - 1" /> になる（Proposition 1.4-1）。</li>
                    <li>ステップ数が <InlineMath math="k" /> なら <InlineMath math="b \geq F_{k+1}" />、<InlineMath math="a \geq F_{k+2}" /> である（Lemma 1.4-1）。</li>
                    <li><InlineMath math="b" /> が <InlineMath math="d" /> 桁ならステップ数は <InlineMath math="5d" /> 以下である（ラメの定理、Theorem 1.4-1）。</li>
                    <li>互除法は <InlineMath math="(a, b) \to (b, a \bmod b)" /> の置き換えをくり返す簡潔な手順で実装できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
