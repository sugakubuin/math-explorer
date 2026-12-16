import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SignedMeasureAndHahnDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章では、測度どうしの関係を調べます。ある測度が別の測度の「密度」で書けるのはいつか（ラドン＝ニコディムの定理）、書けない部分はどう分離できるか（ルベーグ分解）、そして <InlineMath math="L^p" /> 上の線形汎関数はどのような形をしているか（リースの表現定理）が主題です。その準備として、この節では負の値もとる「符号付き測度」を導入し、空間を正の部分と負の部分に分けるハーン分解定理を証明します。以下、<InlineMath math="(X, \mathcal{A})" /> を可測空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">符号付き測度</h2>

            <p className="leading-relaxed">
                2つの測度の差 <InlineMath math="\mu_1 - \mu_2" /> や、符号の変わる関数の積分 <InlineMath math="\displaystyle \int_E f \, d\mu" /> は、負の値もとる集合関数になります。<InlineMath math="\infty - \infty" /> が現れないように、<InlineMath math="\infty" /> と <InlineMath math="-\infty" /> の一方だけを許します。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (符号付き測度)">
                <p>関数 <InlineMath math="\nu : \mathcal{A} \to [-\infty, \infty]" /> が<b>符号付き測度（signed measure）</b>であるとは、次をみたすことをいう。</p>
                <p>(1) <InlineMath math="\nu" /> は値 <InlineMath math="\infty" /> と <InlineMath math="-\infty" /> の少なくとも一方をとらない。</p>
                <p>(2) <InlineMath math="\nu(\emptyset) = 0" /> である。</p>
                <p>(3) 互いに素な <InlineMath math="E_n \in \mathcal{A}" /> について <InlineMath math="\displaystyle \nu(\bigcup_n E_n) = \sum_n \nu(E_n)" /> である。</p>
                <p>(3) の和集合は <InlineMath math="E_n" /> の並べ方によらないので、左辺が有限ならば右辺の級数はどの順序でも同じ値に収束し、したがって絶対収束する。<InlineMath math="\nu" /> が有限の値だけをとるとき、<b>有限な符号付き測度</b>という。区別のため、これまでの測度を<b>正値測度</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (密度による符号付き測度)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間、<InlineMath math="f \in L^1(\mu)" /> とし、<InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> とおく。<InlineMath math="\displaystyle \nu(E) = \int_E f^+ \, d\mu - \int_E f^- \, d\mu" /> の各項は有限な測度である（Corollary 3.3-3）ので、<InlineMath math="\nu" /> は有限な符号付き測度である。たとえば <InlineMath math="[-1, 2]" /> 上のルベーグ測度と <InlineMath math="f(x) = x" /> では</p>
                <BlockMath math="\nu([-1, 0]) = \int_{-1}^0 x \, dx = -\frac{1}{2}, \quad \nu([0, 2]) = \int_0^2 x \, dx = 2" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                符号付き測度では、<InlineMath math="\nu(E) \ge 0" /> であっても <InlineMath math="E" /> の部分集合の値が負になることがあります。そこで、すべての部分集合で符号が定まる集合を考えます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (正集合・負集合・零集合)">
                <p><InlineMath math="\nu" /> を符号付き測度とする。<InlineMath math="P \in \mathcal{A}" /> が<b>正集合（positive set）</b>であるとは、<InlineMath math="P" /> のすべての可測部分集合 <InlineMath math="E" /> について <InlineMath math="\nu(E) \ge 0" /> となることをいう。同様に、すべての可測部分集合で <InlineMath math="\nu(E) \le 0" /> となる集合を<b>負集合（negative set）</b>、<InlineMath math="\nu(E) = 0" /> となる集合を <InlineMath math="\nu" /><b>-零集合</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (正集合の判定)">
                <p>Example 7.1-1 の <InlineMath math="\displaystyle \nu(E) = \int_E x \, dx" />（<InlineMath math="[-1, 2]" /> 上）を考える。<InlineMath math="E \subset [0, 2]" /> ならば <InlineMath math="E" /> 上で <InlineMath math="x \ge 0" /> なので <InlineMath math="\nu(E) \ge 0" /> であり、<InlineMath math="[0, 2]" /> は正集合である。同様に <InlineMath math="[-1, 0]" /> は負集合である。一方</p>
                <BlockMath math="\nu([-1, 1]) = \int_{-1}^1 x \, dx = 0" />
                <p>であるが、部分集合 <InlineMath math="[0, 1]" /> では <InlineMath math="\nu([0, 1]) = 1/2 \neq 0" /> なので、<InlineMath math="[-1, 1]" /> は <InlineMath math="\nu" />-零集合ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハーン分解定理</h2>

            <p className="leading-relaxed">
                Example 7.1-2 では、空間が正集合 <InlineMath math="[0, 2]" /> と負集合 <InlineMath math="[-1, 0)" /> に分かれました。一般の符号付き測度でもこのような分解ができることを示します。以下では <InlineMath math="\nu" /> が値 <InlineMath math="-\infty" /> をとらないとします（値 <InlineMath math="\infty" /> をとらない場合は <InlineMath math="-\nu" /> を考えればよい）。このとき <InlineMath math="\nu(E)" /> が有限ならば、<InlineMath math="E" /> の可測部分集合 <InlineMath math="A" /> について <InlineMath math="\nu(A) = \nu(E) - \nu(E \setminus A)" /> も有限です。
            </p>

            <ContentBox type="lemma" title="Lemma 7.1-1 (負集合の抽出)">
                <p><InlineMath math="\nu(E) < 0" /> となる <InlineMath math="E \in \mathcal{A}" /> は、<InlineMath math="\nu(N) \le \nu(E)" /> をみたす負集合 <InlineMath math="N \subset E" /> を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E" /> から正の値をもつ部分集合を、帰納的に取り除く。<InlineMath math="A_1, \dots, A_{n-1}" /> が選ばれたとき</p>
                <BlockMath math="t_n = \sup\Bigl\{\nu(A) \Bigm| A \subset E \setminus \bigcup_{k < n} A_k\Bigr\} \in [0, \infty]" />
                <p>とおき（<InlineMath math="A = \emptyset" /> より <InlineMath math="t_n \ge 0" />）、<InlineMath math="\displaystyle E \setminus \bigcup_{k < n} A_k" /> の部分集合 <InlineMath math="A_n" /> を <InlineMath math="\nu(A_n) \ge \min\{t_n/2, 1\}" /> となるように選ぶ（<InlineMath math="t_n = 0" /> ならば <InlineMath math="A_n = \emptyset" />）。<InlineMath math="\displaystyle N = E \setminus \bigcup_n A_n" /> とおくと、<InlineMath math="A_n" /> は互いに素なので</p>
                <BlockMath math="\nu(E) = \nu(N) + \sum_n \nu(A_n)" />
                <p>である。<InlineMath math="\nu(E)" /> は有限で、<InlineMath math="\nu(N) > -\infty" />、<InlineMath math="\nu(A_n) \ge 0" /> なので、<InlineMath math="\displaystyle \sum_n \nu(A_n) < \infty" /> であり、<InlineMath math="\nu(A_n) \to 0" /> となる。よって <InlineMath math="\min\{t_n/2, 1\} \to 0" />、すなわち <InlineMath math="t_n \to 0" /> である。また <InlineMath math="\displaystyle \nu(N) = \nu(E) - \sum_n \nu(A_n) \le \nu(E)" /> である。<InlineMath math="A \subset N" /> ならば、すべての <InlineMath math="n" /> で <InlineMath math="\displaystyle A \subset E \setminus \bigcup_{k < n} A_k" /> なので <InlineMath math="\nu(A) \le t_n" /> であり、<InlineMath math="n \to \infty" /> として <InlineMath math="\nu(A) \le 0" /> を得る。よって <InlineMath math="N" /> は負集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 7.1-1 の符号付き測度で、抽出される負集合を確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (抽出の確認)">
                <p><InlineMath math="\displaystyle \nu(E) = \int_E x \, dx" />（<InlineMath math="[-1, 2]" /> 上）と <InlineMath math="E = [-1, 1/2]" /> について</p>
                <BlockMath math="\nu(E) = \int_{-1}^{1/2} x \, dx = \frac{1}{2}\Bigl(\frac{1}{4} - 1\Bigr) = -\frac{3}{8}" />
                <p>である。<InlineMath math="E" /> から正の値をもつ部分 <InlineMath math="(0, 1/2]" /> を取り除いた <InlineMath math="N = [-1, 0]" /> は負集合で、<InlineMath math="\nu(N) = -1/2 \le -3/8" /> をみたす。取り除いた部分の値 <InlineMath math="\nu((0, 1/2]) = 1/8" /> だけ、<InlineMath math="\nu(N)" /> は <InlineMath math="\nu(E)" /> より小さい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                負集合の値をできるだけ小さくしたものを集めると、空間全体の分解が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (ハーン分解定理)">
                <p><InlineMath math="\nu" /> を符号付き測度とする。正集合 <InlineMath math="P" /> と負集合 <InlineMath math="N" /> で、<InlineMath math="X = P \cup N" />、<InlineMath math="P \cap N = \emptyset" /> となるものが存在する。この分解 <InlineMath math="(P, N)" /> を<b>ハーン分解</b>という。別のハーン分解 <InlineMath math="(P', N')" /> があれば、<InlineMath math="P \triangle P'" />（<InlineMath math="= N \triangle N'" />）は <InlineMath math="\nu" />-零集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\nu" /> は値 <InlineMath math="-\infty" /> をとらないとしてよい。負集合の値の下限を <InlineMath math="s = \inf\{\nu(N) \mid N \text{ は負集合}\} \le 0" /> とし、負集合の列 <InlineMath math="N_j" /> を <InlineMath math="\nu(N_j) \to s" /> となるようにとる。<InlineMath math="\displaystyle N = \bigcup_j N_j" /> は負集合である。実際、<InlineMath math="A \subset N" /> は互いに素な集合 <InlineMath math="\displaystyle A \cap N_j \setminus \bigcup_{i < j} N_i" /> の和であり、それぞれ負集合 <InlineMath math="N_j" /> の部分集合なので値は <InlineMath math="0" /> 以下である。<InlineMath math="\nu(N) = \nu(N_j) + \nu(N \setminus N_j) \le \nu(N_j)" /> より <InlineMath math="\nu(N) = s" /> であり、<InlineMath math="\nu" /> は <InlineMath math="-\infty" /> をとらないので <InlineMath math="s > -\infty" /> である。</p>
                <p><InlineMath math="P = X \setminus N" /> が正集合であることを示す。<InlineMath math="E \subset P" /> で <InlineMath math="\nu(E) < 0" /> となるものがあれば、Lemma 7.1-1 より負集合 <InlineMath math="N' \subset E" /> で <InlineMath math="\nu(N') < 0" /> となるものがある。<InlineMath math="N \cup N'" /> は負集合で</p>
                <BlockMath math="\nu(N \cup N') = s + \nu(N') < s" />
                <p>となり、<InlineMath math="s" /> の定義に反する。</p>
                <p>一意性を示す。<InlineMath math="P \setminus P' = P \cap N'" /> は正集合 <InlineMath math="P" /> の部分集合かつ負集合 <InlineMath math="N'" /> の部分集合なので、その可測部分集合の値は <InlineMath math="0" /> 以上かつ <InlineMath math="0" /> 以下、すなわち <InlineMath math="0" /> である。<InlineMath math="P' \setminus P" /> も同様なので、<InlineMath math="P \triangle P'" /> は <InlineMath math="\nu" />-零集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                密度で与えられた符号付き測度では、ハーン分解は密度の符号で与えられます。
            </p>

            <ContentBox type="example" title="Example 7.1-4 (密度による符号付き測度のハーン分解)">
                <p><InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" />（<InlineMath math="f \in L^1(\mu)" />）について、<InlineMath math="P = \{f \ge 0\}" />、<InlineMath math="N = \{f < 0\}" /> とする。<InlineMath math="E \subset P" /> ならば <InlineMath math="E" /> 上で <InlineMath math="f \ge 0" /> なので <InlineMath math="\nu(E) \ge 0" /> であり、同様に <InlineMath math="N" /> は負集合である。よって <InlineMath math="(P, N)" /> はハーン分解である。<InlineMath math="P' = \{f > 0\}" />、<InlineMath math="N' = \{f \le 0\}" /> もハーン分解であり、2つの分解の差 <InlineMath math="\{f = 0\}" /> の部分集合では <InlineMath math="\nu = 0" /> なので、Theorem 7.1-1 の一意性と一致する。<InlineMath math="\{f = 0\}" /> はどちらに入れてもよい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ハーン分解は、物理的には次のように解釈できます。
            </p>

            <ContentBox type="remark" title="ハーン分解の意味：電荷の分布">
                <p>符号付き測度 <InlineMath math="\nu" /> を、空間に分布した電荷とみなすと、<InlineMath math="\nu(E)" /> は領域 <InlineMath math="E" /> に含まれる電荷の総量です。ハーン分解は、空間を「正の電荷だけがある領域 <InlineMath math="P" />」と「負の電荷だけがある領域 <InlineMath math="N" />」に分けられることを意味します。正負の電荷が打ち消し合って <InlineMath math="\nu(E) = 0" /> となる領域もありますが（Example 7.1-2 の <InlineMath math="[-1, 1]" />）、ハーン分解はそうした打ち消し合いを解きほぐします。境界にあたる部分は <InlineMath math="\nu" />-零集合なので、どちらに入れても構いません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「符号付き測度」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「ジョルダン分解」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>値 <InlineMath math="\infty" /> と <InlineMath math="-\infty" /> の一方だけを許し、可算加法的な集合関数を符号付き測度という。可積分関数の積分 <InlineMath math="\displaystyle \int_E f \, d\mu" /> は有限な符号付き測度である。</li>
                    <li>すべての可測部分集合で値が非負（非正）の集合を正集合（負集合）という。値が負の集合は、値がそれ以下の負集合を含む。</li>
                    <li>空間は正集合と負集合に分解でき、分解は <InlineMath math="\nu" />-零集合の差を除いて一意である（ハーン分解定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
