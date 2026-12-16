import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertTenthProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの決定不可能な問題は、機械やプログラムについてのものでした。そのため、決定不可能性は計算の理論の内輪の話にも見えます。この節では、整数係数の多項式方程式という、まったく古典的な対象にも同じ現象が現れることを見ます。</p>

            <p className="leading-relaxed">ヒルベルトは1900年の講演で、整数係数の多項式方程式が整数解をもつかどうかを判定する一般的な方法を見つけよ、という問題を出しました。第10問題（Hilbert's tenth problem）です。70年後の答えは、そのような方法は存在しない、でした。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディオファントス集合</h2>

            <p className="leading-relaxed">方程式の解の有無を、集合の定義の道具として使います。</p>

            <ContentBox type="definition" title="Definition 2.7-1 (ディオファントス集合)">
                <p><InlineMath math="p" /> を整数係数の多項式とする。次の形で書ける集合 <InlineMath math="A \subseteq \mathbb{N}" /> を<b>ディオファントス集合</b>（Diophantine set）という。</p>
                <BlockMath math="A = \{ x : \exists \vec{y} \in \mathbb{N}^m \, (p(x, \vec{y}) = 0) \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.7-1 (合成数と偶数)">
                <p>偶数の全体は <InlineMath math="\exists y \, (x - 2y = 0)" /> で定義される。合成数の全体は <InlineMath math="\exists y, z \, (x - (y + 2)(z + 2) = 0)" /> で定義される。<InlineMath math="x = 6" /> では <InlineMath math="y = 0, z = 1" /> が解になる。</p>
            </ContentBox>

            <p className="leading-relaxed">合成数の定義は簡単ですが、補集合である素数の全体を同じ形で書くことは自明ではありません。どのような集合がこの形で書けるかが、問題の核心です。</p>

            <ContentBox type="proposition" title="Proposition 2.7-1 (ディオファントス集合の性質)">
                <p>ディオファントス集合は再帰的可算である。また、2つのディオファントス集合の和集合と共通部分もディオファントス集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\vec{y}" /> を順に試し、<InlineMath math="p(x, \vec{y}) = 0" /> となれば停止する手順があるので、<InlineMath math="A" /> は再帰的可算である。<InlineMath math="A_1, A_2" /> を多項式 <InlineMath math="p_1, p_2" /> で定義し、変数を分ける。和集合は <InlineMath math="p_1 p_2 = 0" />、共通部分は <InlineMath math="p_1^2 + p_2^2 = 0" /> で定義される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">性質の使い方として、複数の条件を1本の方程式にまとめる例を見ます。</p>

            <ContentBox type="example" title="Example 2.7-2 (平方和の利用)">
                <p>「<InlineMath math="x" /> が偶数かつ合成数」は、<InlineMath math="(x - 2a)^2 + (x - (b + 2)(c + 2))^2 = 0" /> の解の存在で表せる。実数や整数では、2乗の和が <InlineMath math="0" /> になるのは各項が <InlineMath math="0" /> のときだけなので、複数の条件は1本の方程式にまとめられる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">MRDP定理と第10問題</h2>

            <p className="leading-relaxed">逆向きの包含、すなわち再帰的可算集合がすべてディオファントス集合になることが、核心の定理です。</p>

            <ContentBox type="theorem" title="Theorem 2.7-1 (MRDP定理)">
                <p>再帰的可算集合は、すべてディオファントス集合である。したがって両者は一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明は長いので、流れを述べる。まず、原始再帰的述語の計算の記録を1つの大きな数に符号化し、有界な全称量化を二項係数の合同式で除去する。デービス、パトナム、ロビンソンはこうして、再帰的可算集合が指数関数 <InlineMath math="a = b^c" /> を含む方程式で定義できることを示した（1961年）。次に、指数関数そのものを多項式方程式で定義する必要がある。マチャセビッチは、フィボナッチ数の整除性を使って、指数的に増える関係がディオファントス的であることを示した（1970年）。ロビンソンの結果と合わせて、指数関数の条件は多項式方程式に置き換わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の驚くべき帰結の1つが、素数を表す多項式です。</p>

            <ContentBox type="example" title="Example 2.7-3 (素数の多項式)">
                <p>素数の全体は再帰的なので、定理によりディオファントス集合である。そのため、正の値がちょうど素数の全体になる整数係数の多項式が存在する。実際に、26変数の具体的な多項式が知られている。</p>
            </ContentBox>

            <p className="leading-relaxed">整数解の問題に移すには、自然数を整数の式で表す必要があります。古典的な四平方和定理が、この役目を果たします。</p>

            <ContentBox type="lemma" title="Lemma 2.7-1 (四平方和定理)">
                <p>任意の <InlineMath math="n \in \mathbb{N}" /> は、整数 <InlineMath math="a, b, c, d" /> により <InlineMath math="n = a^2 + b^2 + c^2 + d^2" /> と表せる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>4個の平方和どうしの積は、四元数のノルムの乗法性により、再び4個の平方和である。<InlineMath math="0, 1, 2" /> は表せるので、奇素数 <InlineMath math="p" /> を考える。<InlineMath math="0 \leq a, b \leq (p - 1)/2" /> の範囲で、<InlineMath math="a^2" /> の剰余は <InlineMath math="(p+1)/2" /> 通り、<InlineMath math="-1 - b^2" /> の剰余も <InlineMath math="(p+1)/2" /> 通りあるので、どこかで一致し、<InlineMath math="a^2 + b^2 + 1 = mp" />（<InlineMath math="0 < m < p" />）となる。そこで <InlineMath math="mp = x_1^2 + x_2^2 + x_3^2 + x_4^2" /> となる最小の <InlineMath math="m > 0" /> をとる。<InlineMath math="m > 1" /> とする。<InlineMath math="m" /> が偶数なら、<InlineMath math="x_i" /> を偶奇でそろえて2組にし、<InlineMath math="(x_1 \pm x_2)/2" />、<InlineMath math="(x_3 \pm x_4)/2" /> の平方和が <InlineMath math="(m/2) p" /> になるので、最小性に反する。<InlineMath math="m" /> が奇数なら、<InlineMath math="y_i \equiv x_i \pmod m" /> で <InlineMath math="|y_i| < m/2" /> にとると、<InlineMath math="\displaystyle \sum y_i^2 = mr" />（<InlineMath math="0 \leq r < m" />）である。<InlineMath math="r = 0" /> なら各 <InlineMath math="x_i" /> が <InlineMath math="m" /> の倍数で <InlineMath math="m" /> が <InlineMath math="p" /> を割り切り、矛盾する。<InlineMath math="r > 0" /> のとき、2つの平方和の積 <InlineMath math="m^2 rp" /> を表す四元数の4成分はすべて <InlineMath math="m" /> で割り切れるので、<InlineMath math="m^2" /> で割ると <InlineMath math="rp" /> の表示が得られ、これも最小性に反する。よって <InlineMath math="m = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">道具がそろったので、第10問題への答えを述べます。</p>

            <ContentBox type="corollary" title="Corollary 2.7-1 (第10問題の否定的解決)">
                <p>整数係数の多項式方程式が整数解をもつかどうかを判定するアルゴリズムは存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>MRDP定理により、<InlineMath math="K" /> を定義する多項式 <InlineMath math="p(x, \vec{y})" /> がある。各 <InlineMath math="y_j" /> を <InlineMath math="a_j^2 + b_j^2 + c_j^2 + d_j^2" /> で置き換えた多項式を <InlineMath math="q_x" /> とする。四平方和定理により、<InlineMath math="q_x = 0" /> が整数解をもつことと、<InlineMath math="x \in K" /> とは同値である。整数解の有無が判定できれば <InlineMath math="K" /> が判定できるので、停止問題の決定不可能性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般の方法がないことは、個々の方程式の族が解けないことを意味しません。</p>

            <ContentBox type="example" title="Example 2.7-4 (個々の方程式と一般の方法)">
                <p>1変数の整数係数の方程式は、整数解があれば定数項を割り切るので、判定できる。1次方程式 <InlineMath math="ax + by = c" /> も、最大公約数の条件で判定できる。定理が述べるのは、変数の個数や次数を制限しない一般の方法がないことである。</p>
            </ContentBox>

            <p className="leading-relaxed">整数を有理数に取り替えると、状況はまだ分かっていません。</p>

            <ContentBox type="remark" title="有理数解の問題">
                <p>整数解を有理数解に変えた問題が決定可能かどうかは、まだ分かっていません。整数の全体を有理数の中で方程式の解として定義できれば否定的に解けますが、それができるかどうかも未解決です。なお、次数が2以下の場合は判定できる一方、次数を4に制限しても判定不能であることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">計算の理論の否定的な結果が、古典的な方程式の問題にも現れました。要点をまとめます。</p>

            <ContentBox type="note" title="§2.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ディオファントス集合は、多項式方程式の解の存在で定義される集合で、再帰的可算である。</li>
                    <li>MRDP定理により、再帰的可算集合はすべてディオファントス集合である。</li>
                    <li>四平方和定理と合わせると、整数解の有無を判定するアルゴリズムはない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
