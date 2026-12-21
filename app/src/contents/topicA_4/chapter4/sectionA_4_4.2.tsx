import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function LadnerTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">NP に属する問題は、実際に調べてみると、ほとんどが、P に属するか、NP 完全であるかの、どちらかに分類できます。ところが、P と NP が異なるならば、そのどちらでもない問題が存在することが、ラドナーによって、1975 年に証明されました。この節では、この定理を示します。</p>

            <p className="leading-relaxed">証明は、前の節の対角化と、SAT の入力の後ろに無意味な 1 を並べる「パディング」の、2 つの道具を組み合わせます。パディングの長さを、ゆっくりと大きくしていくことで、問題の難しさを、P と NP 完全の「中間」に調整するのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">NP 中間問題とパディング</h2>

            <p className="leading-relaxed">P と NP 完全の、どちらでもない NP の問題に、名前をつけます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (NP 中間問題)">
                <p>言語 <InlineMath math="L" /> が、次の 3 つをすべてみたすとき、<InlineMath math="L" /> を <b>NP 中間問題</b>という。</p>
                <p>(1) <InlineMath math="L \in \mathrm{NP}" />。(2) <InlineMath math="L \notin P" />。(3) <InlineMath math="L" /> は NP 完全でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (NP 中間問題の候補)">
                <p>グラフ同型問題 GI と、素因数分解の判定版 FACT（§2.4）は、どちらも NP に属し、NP 完全でないと考えられている。しかし、どちらも P に属すると分かっていないので、現時点では、NP 中間問題であると証明された、自然な問題はない。</p>
                <p className="mt-2">もし FACT が NP 完全だとすると、Proposition 2.4-1 (2) と Corollary 2.4-1 により NP = co-NP となる。また、P = NP ならば、NP の問題はすべて P に属するので、NP 中間問題は存在しない。したがって、NP 中間問題が存在するかどうかは、P と NP の関係に依存する。この節では、P と NP が異なるならば、中間問題が存在することを示す。</p>
            </ContentBox>

            <p className="leading-relaxed">パディングは、入力の後ろに、長さの決まった 1 の列を足して、入力を人工的に長くする手法です。入力が長くなれば、「入力の長さの多項式時間」で許される計算時間が、増えます。パディングの長さを、元の入力の長さ <InlineMath math="n" /> の、<InlineMath math="H(n)" /> 乗にしたとき、<InlineMath math="H" /> がどう振る舞うかで、言語の難しさが決まります。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (パディングした SAT)">
                <p><InlineMath math="H : \mathbb{N} \to \mathbb{N}" /> を、多項式時間で計算できる関数とする。次の言語を考える。</p>
                <BlockMath math="\mathrm{SAT}_H = \{\, \psi\, 0\, 1^{\,n^{H(n)}} \mid \psi \in \mathrm{SAT},\ n = |\psi| \,\}" />
                <p>このとき、<InlineMath math="\mathrm{SAT}_H \in \mathrm{NP}" /> である。さらに、<InlineMath math="H" /> が有界ならば（ある定数 <InlineMath math="C" /> があって、すべての <InlineMath math="n" /> で <InlineMath math="H(n) \le C" /> ならば）、<InlineMath math="\mathrm{SAT}_H" /> は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(NP に属すること) 入力 <InlineMath math="w" />（長さ <InlineMath math="N" />）に対して、まず、<InlineMath math="w" /> を、<InlineMath math="\psi 0 1^m" /> の形に分ける。最後の 0 より前を <InlineMath math="\psi" />、後ろの 1 の個数を <InlineMath math="m" /> とする（1 通りに決まる）。<InlineMath math="n = |\psi|" /> とおき、<InlineMath math="H(n)" /> を計算する。<InlineMath math="H" /> は多項式時間で計算できるので、<InlineMath math="n \le N" /> の多項式時間である。次に、<InlineMath math="m = n^{H(n)}" /> を確かめる。<InlineMath math="n \ge 2" /> ならば、<InlineMath math="H(n) > N" /> のとき、<InlineMath math="n^{H(n)} \ge 2^{H(n)} > N \ge m" /> なので、不一致として拒否する。<InlineMath math="H(n) \le N" /> のときは、<InlineMath math="n" /> を <InlineMath math="H(n)" /> 回かけ算し、途中で <InlineMath math="m" /> を超えたら打ち切る。これは多項式時間である。最後に、<InlineMath math="\psi \in \mathrm{SAT}" /> を、充足する割り当てを非決定的に推測して確かめる。よって <InlineMath math="\mathrm{SAT}_H \in \mathrm{NP}" /> である。</p>
                <p className="mt-2">(<InlineMath math="H \le C" /> のとき NP 完全) SAT <InlineMath math="\le_p" /> <InlineMath math="\mathrm{SAT}_H" /> を示す。論理式 <InlineMath math="\psi" />（長さ <InlineMath math="n" />）を、<InlineMath math="\psi 0 1^{n^{H(n)}}" /> に写す。この語の長さは <InlineMath math="n + 1 + n^{H(n)} \le n + 1 + n^C" /> で、<InlineMath math="n" /> の多項式であり、<InlineMath math="H(n)" /> を多項式時間で計算できるので、この変換も多項式時間である。定義から、<InlineMath math="\psi \in \mathrm{SAT} \iff \psi 0 1^{n^{H(n)}} \in \mathrm{SAT}_H" /> が成り立つ。よって SAT <InlineMath math="\le_p \mathrm{SAT}_H" /> で、<InlineMath math="\mathrm{SAT}_H \in \mathrm{NP}" /> と合わせて、Theorem 1.3-1 (2) により、<InlineMath math="\mathrm{SAT}_H" /> は NP 完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な、<InlineMath math="H" /> が定数の場合を、具体的に確かめます。</p>

            <ContentBox type="example" title="Example 4.2-2 (H(n) = 2 のときのパディングの長さ)">
                <p><InlineMath math="H(n) = 2" /> とすると、<InlineMath math="\mathrm{SAT}_H" /> の語は、<InlineMath math="\psi 0 1^{n^2}" /> である。長さ <InlineMath math="n = 5" /> の論理式 <InlineMath math="\psi" /> は、<InlineMath math="5^2 = 25" /> 個の 1 を後ろにつけて、長さ <InlineMath math="5 + 1 + 25 = 31" /> の語になる。<InlineMath math="n = 10" /> では、<InlineMath math="10 + 1 + 100 = 111" /> である。</p>
                <p className="mt-2">パディングの長さは、<InlineMath math="n" /> の 2 乗で、多項式なので、SAT から <InlineMath math="\mathrm{SAT}_H" /> への還元は、多項式時間で作れる。これが、<InlineMath math="H" /> が有界のとき、<InlineMath math="\mathrm{SAT}_H" /> が NP 完全になる理由である。一方、<InlineMath math="H(n)" /> が <InlineMath math="n" /> とともに限りなく大きくなると、パディングの長さ <InlineMath math="n^{H(n)}" /> は、どんな多項式よりも長くなって、この還元は、多項式時間では作れなくなる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラドナーの定理</h2>

            <p className="leading-relaxed">ラドナーの定理の証明の鍵は、<InlineMath math="H(n)" /> を、「P の機械が <InlineMath math="\mathrm{SAT}_H" /> を正しく判定できているうちは、ゆっくり大きくし、できなくなったら増やすのをやめる」という、対角化で作ることです。<InlineMath math="H" /> の定義が <InlineMath math="\mathrm{SAT}_H" /> に依存し、<InlineMath math="\mathrm{SAT}_H" /> の定義が <InlineMath math="H" /> に依存する、一見すると循環した定義ですが、短い語についてだけ確かめることで、循環を避けます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ラドナーの定理)">
                <p><InlineMath math="P \ne \mathrm{NP}" /> ならば、NP 中間問題が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式時間の機械を、番号 <InlineMath math="i = 1, 2, \ldots" /> で並べる。具体的には、すべてのチューリング機械の符号を並べ、どの機械も無限回現れるようにし、<InlineMath math="M_i" /> を、<InlineMath math="i \cdot |x|^i" /> ステップで打ち切るものとする。多項式時間で判定できる言語は、どれも、ある <InlineMath math="M_i" /> が判定する。</p>
                <p className="mt-2"><b>関数 <InlineMath math="H" /> の定義</b>: <InlineMath math="n < 16" /> では <InlineMath math="H(n) = 1" /> とする。<InlineMath math="n \ge 16" /> のとき、「長さが <InlineMath math="\log n" /> 以下のすべての語 <InlineMath math="x" /> について、<InlineMath math="M_i" /> が <InlineMath math="\mathrm{SAT}_H(x)" /> を正しく出力する」ことをみたす最小の <InlineMath math="i" />（ただし <InlineMath math="1 \le i < \log\log n" />）を <InlineMath math="H(n)" /> とし、そのような <InlineMath math="i" /> がなければ <InlineMath math="H(n) = \lceil \log\log n \rceil" /> とする。長さ <InlineMath math="\log n" /> 以下の語について <InlineMath math="\mathrm{SAT}_H" /> が何であるかは、<InlineMath math="H" /> の、<InlineMath math="\log n" /> 以下の長さでの値だけで決まるので、<InlineMath math="H" /> は、<InlineMath math="n" /> についての帰納法で、矛盾なく定まる。</p>
                <p className="mt-2"><b><InlineMath math="H" /> が多項式時間で計算できること</b>: <InlineMath math="H(n)" /> を求めるには、長さ <InlineMath math="\log n" /> 以下の <InlineMath math="O(n)" /> 個の語 <InlineMath math="x" /> のそれぞれについて、<InlineMath math="\mathrm{SAT}_H(x)" /> を計算する。そのためには、<InlineMath math="x = \psi 0 1^m" /> と読み、<InlineMath math="H(|\psi|)" /> を（帰納的に）計算し、<InlineMath math="m = |\psi|^{H(|\psi|)}" /> を確かめ、<InlineMath math="\psi" /> の充足可能性を、<InlineMath math="|\psi| \le \log n" /> なので、<InlineMath math="2^{\log n} = n" /> 通りの割り当てで調べる。また、<InlineMath math="i \le \log\log n" /> 個の機械を、それぞれ <InlineMath math="i |x|^i \le (\log\log n)(\log n)^{\log\log n} \le n" /> ステップ（十分大きな <InlineMath math="n" />）まで動かして比べる。再帰の深さは <InlineMath math="\log^* n" /> 程度で、各階層の計算量は <InlineMath math="n" /> の多項式なので、<InlineMath math="H" /> は多項式時間で計算できる。Proposition 4.2-1 により、<InlineMath math="\mathrm{SAT}_H \in \mathrm{NP}" /> である。</p>
                <p className="mt-2"><b><InlineMath math="\mathrm{SAT}_H \notin P" /></b>: <InlineMath math="\mathrm{SAT}_H \in P" /> とすると、ある <InlineMath math="M_i" /> が <InlineMath math="\mathrm{SAT}_H" /> を判定する。<InlineMath math="\log\log n > i" /> をみたす十分大きな <InlineMath math="n" /> では、<InlineMath math="M_i" /> は、すべての語に対して正しいので、最小の条件をみたす番号は <InlineMath math="i" /> 以下であり、<InlineMath math="H(n) \le i" /> である。よって <InlineMath math="H" /> は有界で、Proposition 4.2-1 により <InlineMath math="\mathrm{SAT}_H" /> は NP 完全になる。すると、SAT <InlineMath math="\le_p \mathrm{SAT}_H \in P" /> から SAT <InlineMath math="\in P" />、すなわち <InlineMath math="P = \mathrm{NP}" /> となり、仮定に反する。</p>
                <p className="mt-2"><b><InlineMath math="\mathrm{SAT}_H" /> は NP 完全でない</b>: <InlineMath math="\mathrm{SAT}_H \notin P" /> なので、各 <InlineMath math="i" /> について、<InlineMath math="M_i" /> が誤る語 <InlineMath math="x_i" /> がある。<InlineMath math="\log n \ge |x_i|" /> をみたす <InlineMath math="n" /> では、<InlineMath math="i" /> は条件をみたさず、<InlineMath math="H(n) \ne i" /> である。したがって、<InlineMath math="n \to \infty" /> のとき、<InlineMath math="H(n) \to \infty" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathrm{SAT}_H" /> が NP 完全だと仮定する。すると、多項式時間（<InlineMath math="n^c" /> 時間）で計算できる関数 <InlineMath math="f" /> があって、<InlineMath math="\psi \in \mathrm{SAT} \iff f(\psi) \in \mathrm{SAT}_H" /> である。<InlineMath math="H(n) \to \infty" /> なので、<InlineMath math="H(n') \le c" /> となる <InlineMath math="n'" /> は有限個で、その最大を <InlineMath math="N_0" /> とする。論理式 <InlineMath math="\psi" /> に対して、次のアルゴリズムで、SAT を多項式時間で解く。</p>
                <p>(1) <InlineMath math="y = f(\psi)" /> を計算する。<InlineMath math="y" /> が <InlineMath math="\psi' 0 1^{m}" /> の形で、<InlineMath math="m = |\psi'|^{H(|\psi'|)}" /> でなければ、<InlineMath math="y \notin \mathrm{SAT}_H" /> なので、<InlineMath math="\psi \notin \mathrm{SAT}" /> として拒否する。</p>
                <p>(2) <InlineMath math="|\psi'| \le N_0" /> ならば、<InlineMath math="\psi'" /> の充足可能性を、全探索（定数時間）で調べて答える。</p>
                <p>(3) <InlineMath math="|\psi'| > N_0" /> ならば、<InlineMath math="\psi'" /> を新しい入力として、同じことを再帰的に行う。</p>
                <p className="mt-2">(3) の場合、<InlineMath math="n' = |\psi'|" /> で、<InlineMath math="H(n') > c" /> なので、<InlineMath math="n'^c < n'^{H(n')} \le |y| \le n^c" /> となり、<InlineMath math="n' < n = |\psi|" /> である。再帰のたびに、論理式の長さが真に小さくなるので、深さは <InlineMath math="n" /> 以下で、各階層で <InlineMath math="n" /> の多項式時間だけかかる。全体は多項式時間で、SAT <InlineMath math="\in P" /> となり、仮定に反する。よって <InlineMath math="\mathrm{SAT}_H" /> は NP 完全でない。以上で、<InlineMath math="\mathrm{SAT}_H" /> が NP 中間問題であることが示された。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、クラスの位置関係の図に表します。<InlineMath math="P \ne \mathrm{NP}" /> のとき、NP の中には、P と NP 完全な問題のほかに、その間にある、NP 中間問題の領域が必ずあります。</p>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="P \ne \mathrm{NP}" /> のときの NP の中の様子。ラドナーの定理により、P にも NP 完全問題の集まりにも入らない、NP 中間問題の領域が、空でない。GI や FACT は、この領域に入ると予想されているが、証明されていない。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">関数 <InlineMath math="H" /> の値が、実際にどのように増えるかを、仮定のもとで確かめます。</p>

            <ContentBox type="example" title="Example 4.2-3 (H の値の増え方)">
                <p><InlineMath math="H(n)" /> は、<InlineMath math="n" /> が大きくなると、<InlineMath math="M_1, M_2, \ldots" /> が誤る語の長さに応じて増える。たとえば、<InlineMath math="M_1" /> が誤る最短の語の長さが 3、<InlineMath math="M_2" /> が 7、<InlineMath math="M_3" /> が 13 であると仮定する（実際の値は、機械の並べ方で決まるので、この数値は仮定である）。</p>
                <p className="mt-2">このとき、<InlineMath math="\log n \le 2" /> では <InlineMath math="M_1" /> が条件をみたし、<InlineMath math="3 \le \log n \le 6" /> では <InlineMath math="M_2" /> が、<InlineMath math="7 \le \log n \le 12" /> では <InlineMath math="M_3" /> が、それぞれ最小の条件をみたす番号である。ただし、<InlineMath math="H(n) \le \lceil \log\log n \rceil" /> の上限があるので、<InlineMath math="n = 2^6" /> では <InlineMath math="H(n) = 2" />、<InlineMath math="n = 2^7" /> では <InlineMath math="M_2" /> が誤るので、条件をみたす番号が上限 <InlineMath math="\log\log 2^7 < 3" /> の範囲になく、<InlineMath math="H(n) = \lceil \log\log 2^7 \rceil = 3" /> となる。<InlineMath math="n = 2^{13}" /> では、同じ理由で <InlineMath math="H(n) = \lceil \log 13 \rceil = 4" /> となる。つまり、<InlineMath math="H(n)" /> が 1 増えるのは、<InlineMath math="n" /> が、何倍にも、指数関数的に大きくなったときだけで、増え方は、非常にゆっくりである。</p>
            </ContentBox>

            <p className="leading-relaxed">ラドナーの定理は、さらに強い形にも拡張されています。</p>

            <ContentBox type="remark" title="ラドナーの定理の一般化と、実際の NP 中間問題の候補">
                <p>ラドナーの定理の証明の考え方は、NP にかぎらず、多くの計算量クラスと還元の組に使えることが、シェーニングらによって示されています。たとえば、<InlineMath math="P \ne \mathrm{NP}" /> ならば、NP 中間問題は 1 つにとどまらず、多項式時間還元に関する難しさの順序が、無限に細かく枝分かれした構造をもちます。</p>
                <p className="mt-2">ただし、ラドナーの定理で作った問題 <InlineMath math="\mathrm{SAT}_H" /> は、対角化で人工的に作ったもので、自然な問題ではありません。自然な NP 中間問題の候補としては、グラフ同型問題、素因数分解、離散対数問題、格子の最短ベクトル問題の近似版、タイル張りの問題の一部などがあげられます。これらが、実際に、NP 中間問題であると証明するには、少なくとも <InlineMath math="P \ne \mathrm{NP}" /> の証明が必要で、現在の数学の手が届かない問題です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、対角化という手法そのものの限界を、オラクルという道具を使って明らかにします。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>NP に属し、P に属さず、NP 完全でもない問題を、NP 中間問題という（Definition 4.2-1）。</li>
                    <li>SAT に、長さ <InlineMath math="n^{H(n)}" /> のパディングをつけた言語 <InlineMath math="\mathrm{SAT}_H" /> は NP に属し、<InlineMath math="H" /> が有界なら NP 完全である（Proposition 4.2-1）。</li>
                    <li>ラドナーの定理：<InlineMath math="P \ne \mathrm{NP}" /> ならば、NP 中間問題が存在する。<InlineMath math="H" /> を、P の機械の列に対する対角化で定める（Theorem 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
