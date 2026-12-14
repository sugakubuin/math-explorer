import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_3 } from '../figures/Figures';

export default function JordanBrouwerAndInvarianceOfDomain() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面上の単純閉曲線は、平面を内部と外部の2つの領域に分けます。これがジョルダンの曲線定理で、見かけに反して、証明には、ホモロジー理論が必要です。本節では、球面の中に埋め込まれた球面や立方体の補集合のホモロジー群を、マイヤー＝ビートリス完全系列で決定し、ジョルダン＝ブラウワーの分離定理を導きます。さらに、これを使って、ユークリッド空間の開集合の間の連続な単射が、開写像になること（領域不変性）と、ユークリッド空間の次元が位相的に決まること（次元の不変性）を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">埋め込まれた球体と球面の補集合</h2>

            <p className="leading-relaxed">空間 <InlineMath math="X" /> から <InlineMath math="Y" /> への単射な連続写像で、<InlineMath math="X" /> から、その像への同相写像を与えるものを、埋め込みといいます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (埋め込み)">
                <p>連続写像 <InlineMath math="h : X \to Y" /> が、単射で、<InlineMath math="X" /> から像 <InlineMath math="h(X)" /> への同相写像を与えるとき、<InlineMath math="h" /> を<b>埋め込み（embedding）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (埋め込みの例)">
                <p>包含写像 <InlineMath math="S^k \hookrightarrow S^n" />（<InlineMath math="k < n" />）は埋め込みである。コンパクト空間から、ハウスドルフ空間への単射な連続写像は、閉写像なので、常に埋め込みである。例えば、閉区間 <InlineMath math="[0, 1]" /> から <InlineMath math="\mathbb{R}^2" /> への単射な連続写像は、埋め込みで、像は弧になる。</p>
            </ContentBox>

            <p className="leading-relaxed">まず、立方体を球面に埋め込んだときの補集合が、ホモロジー的には、自明であることを示します。立方体は、<InlineMath math="I^k = [0, 1]^k" /> とし、<InlineMath math="I^0" /> は1点とします。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (埋め込まれた立方体の補集合)">
                <p><InlineMath math="h : I^k \to S^n" />（<InlineMath math="0 \le k \le n" />）が埋め込みならば、すべての <InlineMath math="i" /> で、次が成り立つ。</p>
                <BlockMath math="\tilde{H}_i(S^n \setminus h(I^k)) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h(I^k)" /> は <InlineMath math="S^n" /> の可縮な閉集合なので、Corollary 3.5-1 (3) より、補集合は空でない。<InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 0" /> のとき、<InlineMath math="S^n" /> から1点を除いた空間は、<InlineMath math="\mathbb{R}^n" /> と同相で、可縮である。</p>
                <p><InlineMath math="k \ge 1" /> とし、<InlineMath math="k - 1" /> まで成り立つとする。<InlineMath math="0 \le a < b \le 1" /> に対し、スラブ <InlineMath math="I_{[a,b]} = I^{k-1} \times [a, b]" /> とおき、<InlineMath math="X_{[a,b]} = S^n \setminus h(I_{[a,b]})" /> とおく。<InlineMath math="c = (a + b)/2" /> として、<InlineMath math="A = X_{[a,c]}" />、<InlineMath math="B = X_{[c,b]}" /> は開集合で、<InlineMath math="A \cap B = X_{[a,b]}" />、<InlineMath math="A \cup B = X_{[c,c]}" /> である。<InlineMath math="X_{[c,c]}" /> は、<InlineMath math="I^{k-1}" /> の埋め込み像の補集合なので、帰納法の仮定により、被約ホモロジーは0である。被約版のマイヤー＝ビートリス完全系列（Theorem 4.1-1）の一部を見ると、次の完全列を得る。</p>
                <BlockMath math="0 = \tilde{H}_{i+1}(A \cup B) \to \tilde{H}_i(A \cap B) \to \tilde{H}_i(A) \oplus \tilde{H}_i(B)" />
                <p>したがって、<InlineMath math="z \in \tilde{H}_i(X_{[a,b]})" /> が0でなければ、<InlineMath math="z" /> の <InlineMath math="X_{[a,c]}" /> か <InlineMath math="X_{[c,b]}" /> への像は、少なくとも一方が0でない。</p>
                <p>さて、<InlineMath math="\tilde{H}_i(X_{[0,1]})" /> に、0でない元 <InlineMath math="z" /> があったとする。上のことを繰り返し、区間を半分にしていくと、長さが0に収束する縮小列 <InlineMath math="[a_m, b_m]" />（<InlineMath math="[a_0, b_0] = [0, 1]" />）で、<InlineMath math="z" /> の <InlineMath math="X_{[a_m, b_m]}" /> への像がいつも0でないものを得る。区間は、1点 <InlineMath math="t" /> に縮む。<InlineMath math="X_{[t,t]}" /> のホモロジーは、帰納法の仮定により0なので、<InlineMath math="z" /> の像は、<InlineMath math="X_{[t,t]}" /> のチェインの境界である。そのチェインのサポートはコンパクトなので、コンパクト集合 <InlineMath math="h(I_{[t,t]})" /> からある距離だけ離れている。すると、十分大きな <InlineMath math="m" /> で、そのチェインは <InlineMath math="X_{[a_m, b_m]}" /> のチェインでもあり、<InlineMath math="z" /> の <InlineMath math="X_{[a_m, b_m]}" /> への像が0になり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、埋め込まれた球面の補集合のホモロジー群が決まります。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (埋め込まれた球面の補集合)">
                <p><InlineMath math="h : S^k \to S^n" />（<InlineMath math="0 \le k < n" />）が埋め込みならば、次が成り立つ。</p>
                <BlockMath math="\tilde{H}_i(S^n \setminus h(S^k)) \cong \begin{cases} \mathbb{Z} & (i = n - k - 1) \\ 0 & (i \ne n - k - 1) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 0" /> のとき、<InlineMath math="S^n" /> から2点を除いた空間は、<InlineMath math="S^{n-1} \times \mathbb{R}" /> と同相で、<InlineMath math="S^{n-1}" /> にホモトピー同値である。Theorem 3.5-3 から、主張を得る。</p>
                <p><InlineMath math="k \ge 1" /> のとき、<InlineMath math="S^k" /> を、上半球 <InlineMath math="D_+" /> と下半球 <InlineMath math="D_-" /> の和とし、共通部分を <InlineMath math="S^{k-1}" /> とする。<InlineMath math="A = S^n \setminus h(D_+)" />、<InlineMath math="B = S^n \setminus h(D_-)" /> は開集合で、Lemma 4.4-1 から、被約ホモロジーは0である。また、<InlineMath math="A \cap B = S^n \setminus h(S^k)" />（Corollary 3.5-1 (1) より空でない）、<InlineMath math="A \cup B = S^n \setminus h(S^{k-1})" /> である。被約版のマイヤー＝ビートリス完全系列より、次の同型を得る。</p>
                <BlockMath math="\tilde{H}_{i+1}(S^n \setminus h(S^{k-1})) \cong \tilde{H}_i(S^n \setminus h(S^k))" />
                <p>帰納法の仮定から、左辺は、<InlineMath math="i + 1 = n - (k-1) - 1" />、すなわち <InlineMath math="i = n - k - 1" /> のときだけ <InlineMath math="\mathbb{Z}" /> で、他は0である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補集合のホモロジー群を、具体的な埋め込みで見ます。</p>

            <ContentBox type="example" title="Example 4.4-2 (補集合の計算例)">
                <p>(1) <InlineMath math="S^1 \hookrightarrow S^2" />（円周）の補集合は、<InlineMath math="\tilde{H}_0 = \mathbb{Z}" /> で、他は0なので、2つの弧状連結成分をもつ。</p>
                <p>(2) <InlineMath math="S^1 \hookrightarrow S^3" />（結び目、絡み目のない円周）の補集合は、<InlineMath math="\tilde{H}_1 = \mathbb{Z}" /> で、他は0である。結び目の種類によらず、同じ結果になる。</p>
                <p>(3) <InlineMath math="k \le n - 2" /> のとき、<InlineMath math="\tilde{H}_0(S^n \setminus h(S^k)) = 0" /> なので、補集合は弧状連結である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離定理と領域不変性</h2>

            <p className="leading-relaxed">余次元1の場合を見ます。<InlineMath math="k = n - 1" /> のとき、補集合の <InlineMath math="\tilde{H}_0" /> が <InlineMath math="\mathbb{Z}" /> なので、弧状連結成分が、ちょうど2つあります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ジョルダン＝ブラウワーの分離定理)">
                <p><InlineMath math="h : S^{n-1} \to S^n" /> が埋め込みならば、補集合 <InlineMath math="S^n \setminus h(S^{n-1})" /> は、ちょうど2つの弧状連結成分をもつ。それぞれは開集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.4-1（<InlineMath math="k = n - 1" />）より、<InlineMath math="\tilde{H}_0(S^n \setminus h(S^{n-1})) \cong \mathbb{Z}" /> で、これは、弧状連結成分が2個であることと同値である（Proposition 3.1-3）。補集合は、<InlineMath math="S^n" /> の開集合で、局所弧状連結なので、各弧状連結成分は開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平面の場合を、具体的に述べます。</p>

            <ContentBox type="example" title="Example 4.4-3 (ジョルダンの曲線定理)">
                <p><InlineMath math="n = 2" /> の場合は、ジョルダンの曲線定理である。平面 <InlineMath math="\mathbb{R}^2" /> 内の単純閉曲線 <InlineMath math="C" /> の補集合は、有界な成分（内部）と、非有界な成分（外部）の2つの弧状連結成分をもつ。ただし、どの成分が内部になるかは、この定理からは決まらない。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>ジョルダン曲線の補集合の 2 つの成分。</>}>
                <Fig4_4_3 />
            </Figure>

            <p className="leading-relaxed">次に、ユークリッド空間の開集合の間の単射な連続写像が、開写像になることを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (領域不変性)">
                <p><InlineMath math="U" /> が <InlineMath math="\mathbb{R}^n" /> の開集合で、<InlineMath math="h : U \to \mathbb{R}^n" /> が単射な連続写像ならば、<InlineMath math="h(U)" /> は <InlineMath math="\mathbb{R}^n" /> の開集合で、<InlineMath math="h : U \to h(U)" /> は同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{R}^n \subset S^n" /> とみなす。<InlineMath math="x \in U" /> を1つとり、<InlineMath math="x" /> を中心とする閉球体 <InlineMath math="D \subset U" /> をとる。<InlineMath math="S = \partial D \cong S^{n-1}" /> である。<InlineMath math="h|_D" /> は、コンパクト空間からの単射なので、埋め込みで（Example 4.4-1）、<InlineMath math="h(D) \cong D^n \cong I^n" /> である。</p>
                <p>Theorem 4.4-1 より、<InlineMath math="S^n \setminus h(S)" /> は、2つの開連結成分 <InlineMath math="V, V'" /> に分かれる。Lemma 4.4-1 より、<InlineMath math="S^n \setminus h(D)" /> は連結で、<InlineMath math="S^n \setminus h(S)" /> に含まれるので、一方の成分、例えば <InlineMath math="V" /> に含まれる。すると、<InlineMath math="V' \subset h(D) \setminus h(S) = h(\mathrm{int}\, D)" /> である。一方、<InlineMath math="h(\mathrm{int}\, D)" /> は連結で、<InlineMath math="S^n \setminus h(S)" /> に含まれ、<InlineMath math="V'" /> と交わるので、<InlineMath math="h(\mathrm{int}\, D) \subset V'" /> である。したがって、<InlineMath math="h(\mathrm{int}\, D) = V'" /> は開集合である。</p>
                <p>これが、<InlineMath math="h(x)" /> を含む <InlineMath math="h(U)" /> の開部分集合なので、<InlineMath math="h(U)" /> は開集合で、<InlineMath math="h" /> は開写像である。単射な開写像は、像への同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">領域不変性から、次元が位相不変量であることがわかります。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (次元の不変性)">
                <p><InlineMath math="U \subset \mathbb{R}^m" /> と <InlineMath math="V \subset \mathbb{R}^n" /> が、空でない開集合で、同相ならば、<InlineMath math="m = n" /> である。特に、<InlineMath math="\mathbb{R}^m \cong \mathbb{R}^n" /> ならば、<InlineMath math="m = n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m < n" /> と仮定する。同相写像 <InlineMath math="g : V \to U" /> と、包含 <InlineMath math="\mathbb{R}^m \to \mathbb{R}^m \times \{0\} \subset \mathbb{R}^n" /> を合成して、単射な連続写像 <InlineMath math="V \to \mathbb{R}^n" /> を得る。Theorem 4.4-2 より、その像は開集合だが、像は <InlineMath math="\mathbb{R}^m \times \{0\}" /> に含まれ、空でない開球を含まないので、矛盾する。<InlineMath math="m > n" /> も、<InlineMath math="g^{-1}" /> で、同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系を使って、空間の区別を行います。</p>

            <ContentBox type="example" title="Example 4.4-4 (定理の応用)">
                <p>(1) <InlineMath math="\mathbb{R}^2 \not\cong \mathbb{R}^3" />、一般に <InlineMath math="\mathbb{R}^m \not\cong \mathbb{R}^n" />（<InlineMath math="m \ne n" />）である。</p>
                <p>(2) <InlineMath math="n" /> 次元の位相多様体の次元は、位相的に決まる。<InlineMath math="n" /> 次元位相多様体と <InlineMath math="m" /> 次元位相多様体は、<InlineMath math="n \ne m" /> ならば、同相でない（局所座標近傍の同相写像を通して、Corollary 4.4-1 を適用する）。</p>
            </ContentBox>

            <p className="leading-relaxed">分離定理について、補足しておきます。</p>

            <ContentBox type="remark" title="分離定理の精密化">
                <p>実際には、ジョルダン＝ブラウワーの分離定理の2つの成分は、どちらも、埋め込まれた球面を境界にもつことも示せます。一方、埋め込まれた球面が、各成分の閉包を、球体にするかどうか（シェーンフリースの問題）は、次元によって答えが違い、<InlineMath math="n = 2" /> では肯定的ですが、<InlineMath math="n \ge 3" /> では、ひとつの条件（局所平坦性）が必要になります。アレクサンダーの角つき球面は、埋め込まれた <InlineMath math="S^2 \subset S^3" /> の一方の成分が、単連結でないことを示しています。本節の証明は、ホモロジーの言葉だけを使うので、このような埋め込みの様子には、立ち入りません。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>埋め込まれた立方体の補集合は、被約ホモロジーが0である（Lemma 4.4-1）。</li>
                    <li>埋め込まれた <InlineMath math="S^k \subset S^n" /> の補集合は、<InlineMath math="\tilde{H}_{n-k-1}" /> だけが <InlineMath math="\mathbb{Z}" /> である（Proposition 4.4-1）。</li>
                    <li>余次元1では、補集合は、ちょうど2つの成分をもつ（Theorem 4.4-1）。</li>
                    <li>領域不変性（Theorem 4.4-2）から、ユークリッド空間の次元が、位相的に決まる（Corollary 4.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
