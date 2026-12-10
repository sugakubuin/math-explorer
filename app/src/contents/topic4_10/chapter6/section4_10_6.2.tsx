import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CobordismGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">同境類の集合に、非交和を演算として入れると、アーベル群になります。これがコボルディズム群です。この群は、多様体の分類を、大幅に粗くしたものですが、トムによって完全に決定され、特性数という、計算しやすい不変量で捉えられます。本節では、コボルディズム群を定義し、低次元の例と、基本的な不変量を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コボルディズム群の定義</h2>

            <p className="leading-relaxed">同境は同値関係です（Proposition 6.1-1）。同値類の集合に、非交和による和を定義します。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (コボルディズム群)">
                <p>閉じた <InlineMath math="n" /> 次元多様体の、同境による同値類の集合を、<InlineMath math="\mathfrak{N}_n" />（<b>非向き付けのコボルディズム群</b>）と書く。向き付けられた閉じた <InlineMath math="n" /> 次元多様体の、向き付けられた同境による同値類の集合を、<InlineMath math="\Omega_n" />（<b>向き付けられたコボルディズム群</b>）と書く。多様体 <InlineMath math="M" /> の類を、<InlineMath math="[M]" /> と書き、次の和を定める。</p>
                <BlockMath math="[M] + [N] = [M \sqcup N]" />
            </ContentBox>

            <p className="leading-relaxed">最初に、零元になる類を確認します。</p>

            <ContentBox type="example" title="Example 6.2-1 (自明な元)">
                <p>零同境な多様体の類は、零元 <InlineMath math="[\emptyset] = 0" /> である。たとえば、<InlineMath math="[S^1] = 0" />（Example 6.1-1）、<InlineMath math="[S^2] = 0" />（<InlineMath math="S^2 = \partial D^3" />）である。一般に、<InlineMath math="[S^n] = 0" /> である（<InlineMath math="S^n = \partial D^{n+1}" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">和が、類のとり方によらず、群の構造を与えることを示します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (コボルディズム群の群構造)">
                <p>(1) <InlineMath math="\Omega_n" /> は、<InlineMath math="[M] + [N] = [M \sqcup N]" /> によりアーベル群をなし、<InlineMath math="-[M] = [-M]" /> である。</p>
                <p>(2) <InlineMath math="\mathfrak{N}_n" /> は、アーベル群で、すべての元 <InlineMath math="x" /> について <InlineMath math="2x = 0" /> が成り立つ（<InlineMath math="\mathbb{Z}/2" /> 上のベクトル空間）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和が well-defined であることを示す。<InlineMath math="M, M'" /> が <InlineMath math="W" /> で、<InlineMath math="N, N'" /> が <InlineMath math="V" /> で同境ならば、<InlineMath math="M \sqcup N" /> と <InlineMath math="M' \sqcup N'" /> は、<InlineMath math="W \sqcup V" /> で同境である。結合律・可換律は、非交和の結合律・可換律による。零元は <InlineMath math="[\emptyset]" /> で、<InlineMath math="M \sqcup \emptyset = M" /> である。</p>
                <p>(1) 逆元を示す。円筒 <InlineMath math="W = M \times [0, 1]" /> の境界は、向きを込めて <InlineMath math="(-M) \times \{0\} \sqcup M \times \{1\}" /> である。したがって、<InlineMath math="M \sqcup (-M)" /> は、<InlineMath math="\partial W" /> で、零同境である。よって、<InlineMath math="[M] + [-M] = 0" /> である。</p>
                <p>(2) <InlineMath math="M \times [0, 1]" /> の境界は、<InlineMath math="M \sqcup M" /> なので、<InlineMath math="2[M] = [M \sqcup M] = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">0次元の場合に、群を決定します。</p>

            <ContentBox type="example" title="Example 6.2-2 (0次元のコボルディズム群)">
                <p>0次元の閉多様体は、有限個の点で、向き付けられた場合は、各点に符号 <InlineMath math="\pm 1" /> がつく。符号つきの個数 <InlineMath math="\mu(M) \in \mathbb{Z}" /> は、同境不変である（向き付けられたコンパクトな1次元多様体の境界点の符号の和が <InlineMath math="0" /> であることによる、Theorem 4.1-1）。逆に、符号つきの個数が等しければ、同境である（正負1組の点は、区間の境界）。したがって、<InlineMath math="\Omega_0 \cong \mathbb{Z}" /> で、<InlineMath math="[\mathrm{pt}]" /> が生成元である。非向き付けの場合は、個数の偶奇だけが残り、<InlineMath math="\mathfrak{N}_0 \cong \mathbb{Z}/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、1次元のコボルディズム群を調べます。1次元多様体の分類（Theorem 4.1-1）から、次が従います。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (1次元のコボルディズム群)">
                <p><InlineMath math="\Omega_1 = 0" /> かつ <InlineMath math="\mathfrak{N}_1 = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉じた1次元多様体は、Theorem 4.1-1 により、円周の非交和である。各円周は、円板の境界なので、零同境で、非交和も零同境である（向き付けも、円板の向きから従う）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">4次元で、最初の非自明な元が現れます。</p>

            <ContentBox type="example" title="Example 6.2-3 (4次元で最初の自明でない元)">
                <p>トムの定理により、<InlineMath math="\Omega_2 = \Omega_3 = 0" /> で、<InlineMath math="\Omega_4 \cong \mathbb{Z}" /> は <InlineMath math="[\mathbb{C}P^2]" /> で生成される（証明は与えない。Remark 参照）。このうち、<InlineMath math="[\mathbb{C}P^2] \ne 0" /> であることは、Example 6.1-5 により、オイラー標数が奇数であることから、直接従う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積と不変量</h2>

            <p className="leading-relaxed">コボルディズム群は、多様体の直積により、環の構造をもちます。</p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (コボルディズム環)">
                <p>直積 <InlineMath math="[M][N] = [M \times N]" /> は、<InlineMath math="\Omega_m \times \Omega_n \to \Omega_{m+n}" /> を定め、<InlineMath math="\displaystyle \Omega_* = \bigoplus_n \Omega_n" /> は、単位元 <InlineMath math="[\mathrm{pt}]" /> をもつ、次数つき環になる。さらに、<InlineMath math="[M][N] = (-1)^{mn} [N][M]" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>well-defined 性を示す。<InlineMath math="M" /> と <InlineMath math="M'" /> が <InlineMath math="W" /> で同境ならば、<InlineMath math="M \times N" /> と <InlineMath math="M' \times N" /> は、<InlineMath math="W \times N" /> で同境である（<InlineMath math="\partial (W \times N) = \partial W \times N" />）。分配律は、非交和と直積の分配律による。</p>
                <p>可換性を示す。成分の入れ替え <InlineMath math="M \times N \to N \times M" /> は微分同相で、積の向きに関して、符号 <InlineMath math="(-1)^{mn}" /> を与える（<InlineMath math="m" /> 個と <InlineMath math="n" /> 個の基底ベクトルの入れ替え）。したがって、<InlineMath math="M \times N" /> と <InlineMath math="(-1)^{mn} (N \times M)" /> は、向き付けられた多様体として微分同相で、同境である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積の簡単な例を見ます。</p>

            <ContentBox type="example" title="Example 6.2-4 (積の例)">
                <p><InlineMath math="[S^1] = 0" /> なので、すべての <InlineMath math="N" /> について、<InlineMath math="[S^1 \times N] = [S^1][N] = 0" /> である。実際、<InlineMath math="S^1 \times N = \partial (D^2 \times N)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">同境不変量の例として、オイラー標数の偶奇があります。</p>

            <ContentBox type="proposition" title="Proposition 6.2-3 (オイラー標数の偶奇)">
                <p><InlineMath math="n" /> が偶数のとき、<InlineMath math="\chi \bmod 2 : \Omega_n \to \mathbb{Z}/2" /> は、群の準同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.1-3 より、零同境な <InlineMath math="M" /> では、<InlineMath math="\chi(M)" /> は偶数である。2つの同境な多様体 <InlineMath math="M, M'" /> については、<InlineMath math="M \sqcup (-M')" /> が零同境なので、<InlineMath math="\chi(M) + \chi(M') = \chi(M \sqcup (-M'))" /> は偶数で、<InlineMath math="\chi(M) \equiv \chi(M') \pmod 2" /> である。したがって、写像は well-defined である。準同型性は、<InlineMath math="\chi(M \sqcup N) = \chi(M) + \chi(N)" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この準同型を、積に適用します。</p>

            <ContentBox type="example" title="Example 6.2-5 (CP^2 と CP^2 の積)">
                <p><InlineMath math="\chi(\mathbb{C}P^2) = 3" /> で、<InlineMath math="\chi \bmod 2 = 1" /> である。したがって、<InlineMath math="[\mathbb{C}P^2] \ne 0" /> である。<InlineMath math="\chi(\mathbb{C}P^2 \times \mathbb{C}P^2) = 9" /> も奇数なので、<InlineMath math="[\mathbb{C}P^2 \times \mathbb{C}P^2] \ne 0" />（<InlineMath math="\Omega_8" /> の元）である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、コボルディズム環全体の構造を述べます。</p>

            <ContentBox type="remark" title="コボルディズム環の構造">
                <p>トムは、コボルディズム環を、ポントリャーギン＝サームの構成（§6.3）を一般化して、ホモトピー論の言葉で計算しました。向き付けられた場合、<InlineMath math="\Omega_n \otimes \mathbb{Q}" /> は、<InlineMath math="\mathbb{Q}[\mathbb{C}P^2, \mathbb{C}P^4, \mathbb{C}P^6, \dots]" /> の次数 <InlineMath math="n" /> の部分に同型で、<InlineMath math="\Omega_n" /> は、<InlineMath math="n = 0, 1, 2, 3, 4, 5, 6, 7, 8" /> で、順に <InlineMath math="\mathbb{Z}, 0, 0, 0, \mathbb{Z}, \mathbb{Z}/2, 0, 0, \mathbb{Z}^2" /> です。非向き付けの場合、<InlineMath math="\mathfrak{N}_*" /> は、<InlineMath math="\mathbb{Z}/2" /> 上の多項式環になります。これらの詳細は、本書の範囲を超えるので、証明は与えていません。同境不変量としては、他にも、シュティーフェル＝ホイットニー数やポントリャーギン数、符号数があります。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>同境類は、非交和を和として、アーベル群 <InlineMath math="\Omega_n" />（向き付けあり）、<InlineMath math="\mathfrak{N}_n" />（向き付けなし、位数2）をなす。</li>
                    <li><InlineMath math="\Omega_0 \cong \mathbb{Z}" />、<InlineMath math="\mathfrak{N}_0 \cong \mathbb{Z}/2" />、<InlineMath math="\Omega_1 = \mathfrak{N}_1 = 0" />。</li>
                    <li>直積により、<InlineMath math="\Omega_*" /> は次数つき環となる。偶数次元のオイラー標数の偶奇は、準同型で、<InlineMath math="[\mathbb{C}P^2] \ne 0" /> を示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
