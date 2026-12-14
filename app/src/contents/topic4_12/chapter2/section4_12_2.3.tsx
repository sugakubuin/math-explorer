import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function PrimesInIntegralExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整拡大 <InlineMath math="A \subset B" /> では、<InlineMath math="B" /> の素イデアルを <InlineMath math="A" /> に制限することで、2 つの環の素イデアルが対応します。幾何の言葉では、空間の間の写像にあたります。</p>

            <p className="leading-relaxed">この節では、この写像がどの点の上にも点をもつか、そして素イデアルの鎖がどこまで「持ち上げ」可能かを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素イデアルの持ち上げと上昇定理</h2>

            <p className="leading-relaxed">素イデアルを調べる定石は、注目する素イデアル以外を局所化で取り除くことです。まず、局所化した環の素イデアルを記述しておきます。局所化 <InlineMath math="S^{-1}A" /> の構成は環論の基礎で扱いました（3-9 環論 の Definition 4.4-2）。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (局所化の素イデアル)">
                <p><InlineMath math="S" /> を環 <InlineMath math="A" /> の積閉集合とする。<InlineMath math="\mathfrak{p} \mapsto S^{-1} \mathfrak{p}" /> は、<InlineMath math="S" /> と交わらない <InlineMath math="A" /> の素イデアルから <InlineMath math="S^{-1}A" /> の素イデアルへの全単射である。逆写像は <InlineMath math="A" /> への引き戻しである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S^{-1}A" /> のイデアル <InlineMath math="\mathfrak{Q}" /> の引き戻しを <InlineMath math="\mathfrak{p}" /> とすると、<InlineMath math="a/s \in \mathfrak{Q}" /> は <InlineMath math="a/1 \in \mathfrak{Q}" /> と同値なので、<InlineMath math="\mathfrak{Q} = S^{-1} \mathfrak{p}" /> である。<InlineMath math="\mathfrak{Q}" /> が素イデアルなら、<InlineMath math="\mathfrak{p}" /> も素イデアルで <InlineMath math="S" /> と交わらない。</p>
                <p className="mt-2">逆に <InlineMath math="\mathfrak{p}" /> が <InlineMath math="S" /> と交わらない素イデアルとする。<InlineMath math="a/1 \in S^{-1} \mathfrak{p}" /> なら、ある <InlineMath math="s \in S" /> で <InlineMath math="s a \in \mathfrak{p}" /> なので <InlineMath math="a \in \mathfrak{p}" /> である。これから引き戻しが <InlineMath math="\mathfrak{p}" /> になり、<InlineMath math="S^{-1} \mathfrak{p}" /> が素イデアルであることもわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">局所化のあとは、素イデアルが極大かどうかが問題になります。整拡大の整域では、体であるかどうかが一方から他方に伝わります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (整拡大と体)">
                <p><InlineMath math="A \subset B" /> を整域の整拡大とする。<InlineMath math="A" /> が体であることと、<InlineMath math="B" /> が体であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> が体で <InlineMath math="x \in B" /> が <InlineMath math="0" /> でないとする。次数最小の関係式では定数項 <InlineMath math="a_n" /> が <InlineMath math="0" /> でないので、<InlineMath math="x (x^{n-1} + \cdots + a_{n-1}) = -a_n" /> から <InlineMath math="x" /> は可逆である。</p>
                <p className="mt-2"><InlineMath math="B" /> が体で <InlineMath math="a \in A" /> が <InlineMath math="0" /> でないとする。<InlineMath math="a^{-1} \in B" /> は整なので <InlineMath math="a^{-n} + c_1 a^{-(n-1)} + \cdots + c_n = 0" /> である。<InlineMath math="a^{n-1}" /> を掛けると <InlineMath math="a^{-1} \in A" /> がわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらを使うと、素イデアルは必ず持ち上がることがわかります。<InlineMath math="\mathfrak{q} \cap A = \mathfrak{p}" /> のとき、<InlineMath math="\mathfrak{q}" /> は <InlineMath math="\mathfrak{p}" /> の上にあるといいます。</p>

            <p className="leading-relaxed">さらに、同じ素イデアルの上にある素イデアルどうしには、包含関係がありません。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (素イデアルの持ち上げと比較不能性)">
                <p><InlineMath math="A \subset B" /> を整拡大、<InlineMath math="\mathfrak{p}" /> を <InlineMath math="A" /> の素イデアルとする。</p>
                <p className="mt-2">(1) <InlineMath math="\mathfrak{p}" /> の上にある <InlineMath math="B" /> の素イデアルが存在する。</p>
                <p className="mt-2">(2) <InlineMath math="\mathfrak{q} \subset \mathfrak{q}'" /> がともに <InlineMath math="\mathfrak{p}" /> の上にあれば、<InlineMath math="\mathfrak{q} = \mathfrak{q}'" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathfrak{p}" /> の上の素イデアル <InlineMath math="\mathfrak{q}" /> が極大であることと、<InlineMath math="\mathfrak{p}" /> が極大であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(3) は、<InlineMath math="A/\mathfrak{p} \subset B/\mathfrak{q}" /> が整域の整拡大であること（Proposition 2.1-1）と Proposition 2.3-1 による。</p>
                <p className="mt-2">(1) <InlineMath math="S = A \setminus \mathfrak{p}" /> とする。<InlineMath math="S^{-1}B" /> は零環でないので極大イデアル <InlineMath math="\mathfrak{n}" /> をもつ。<InlineMath math="S^{-1}B" /> は <InlineMath math="A_{\mathfrak{p}}" /> 上整なので、(3) により <InlineMath math="\mathfrak{n} \cap A_{\mathfrak{p}}" /> は極大で、<InlineMath math="\mathfrak{p} A_{\mathfrak{p}}" /> に等しい。<InlineMath math="\mathfrak{n}" /> の <InlineMath math="B" /> への引き戻しが求める素イデアルである。</p>
                <p className="mt-2">(2) <InlineMath math="S^{-1}\mathfrak{q}" /> と <InlineMath math="S^{-1}\mathfrak{q}'" /> はともに <InlineMath math="\mathfrak{p} A_{\mathfrak{p}}" /> の上にあるので、(3) により極大である。包含関係があるので一致し、Lemma 2.3-1 により <InlineMath math="\mathfrak{q} = \mathfrak{q}'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 つの素イデアルが持ち上がるだけでなく、鎖を下から順に持ち上げることもできます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (上昇定理)">
                <p><InlineMath math="A \subset B" /> を整拡大、<InlineMath math="\mathfrak{p}_1 \subset \mathfrak{p}_2" /> を <InlineMath math="A" /> の素イデアル、<InlineMath math="\mathfrak{q}_1" /> を <InlineMath math="\mathfrak{p}_1" /> の上の素イデアルとする。このとき、<InlineMath math="\mathfrak{p}_2" /> の上の素イデアル <InlineMath math="\mathfrak{q}_2" /> で <InlineMath math="\mathfrak{q}_1 \subset \mathfrak{q}_2" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A/\mathfrak{p}_1 \subset B/\mathfrak{q}_1" /> は整拡大である。<InlineMath math="\mathfrak{p}_2/\mathfrak{p}_1" /> の上の素イデアルをとり（Theorem 2.3-1）、<InlineMath math="B" /> に引き戻せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ガウス整数環では、素数の分解の仕方がそのまま持ち上げの様子になります。2 個に分かれる場合、そのまま残る場合、重複する場合があります。</p>

            <ContentBox type="example" title="Example 2.3-1 (ガウス整数環の素イデアル)">
                <p><InlineMath math="\mathbb{Z} \subset \mathbb{Z}[i]" /> で、<InlineMath math="(5)" /> の上には <InlineMath math="(2 + i)" /> と <InlineMath math="(2 - i)" /> の 2 個がある。<InlineMath math="(3)" /> の上には <InlineMath math="(3)" /> の 1 個だけがある。<InlineMath math="(2)" /> の上には <InlineMath math="(1 + i)" /> があり、<InlineMath math="(2) = (1 + i)^2" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<><InlineMath math="\mathbb{Z}" /> の素イデアル <InlineMath math="(2)" />、<InlineMath math="(3)" />、<InlineMath math="(5)" /> の上にある <InlineMath math="\mathbb{Z}[i]" /> の素イデアル</>}>
                <Fig2_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">下降定理</h2>

            <p className="leading-relaxed">逆に、大きいほうから下に向かって持ち上げるには、整拡大というだけでは足りません。ここで整閉性が役立ちます。まず、素イデアルが引き戻しになる条件を示します。</p>

            <ContentBox type="lemma" title="Lemma 2.3-2 (引き戻しになる条件)">
                <p><InlineMath math="f : A \to B" /> を環準同型、<InlineMath math="\mathfrak{p}" /> を <InlineMath math="A" /> の素イデアルとする。<InlineMath math="f^{-1}(\mathfrak{p} B) = \mathfrak{p}" /> ならば、<InlineMath math="f^{-1}(\mathfrak{q}) = \mathfrak{p}" /> となる <InlineMath math="B" /> の素イデアル <InlineMath math="\mathfrak{q}" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S = f(A \setminus \mathfrak{p})" /> は積閉集合で、仮定により <InlineMath math="\mathfrak{p} B" /> は <InlineMath math="S" /> と交わらない。<InlineMath math="\mathfrak{p} B" /> を含み <InlineMath math="S" /> と交わらないイデアルのうち極大なもの <InlineMath math="\mathfrak{q}" /> をツォルンの補題でとる。<InlineMath math="x, y \notin \mathfrak{q}" /> なら、<InlineMath math="\mathfrak{q} + (x)" /> と <InlineMath math="\mathfrak{q} + (y)" /> は <InlineMath math="S" /> と交わるので、その積を含む <InlineMath math="\mathfrak{q} + (x y)" /> も <InlineMath math="S" /> と交わる。よって <InlineMath math="\mathfrak{q}" /> は素イデアルである。<InlineMath math="f^{-1}(\mathfrak{q})" /> は <InlineMath math="\mathfrak{p}" /> を含み、<InlineMath math="A \setminus \mathfrak{p}" /> と交わらないので <InlineMath math="\mathfrak{p}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件に、整閉整域の最小多項式の性質を組み合わせると、下降定理が証明できます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (下降定理)">
                <p><InlineMath math="A" /> を整閉整域、<InlineMath math="B" /> を <InlineMath math="A" /> を含み <InlineMath math="A" /> 上整な整域とする。<InlineMath math="\mathfrak{p}_2 \subset \mathfrak{p}_1" /> を <InlineMath math="A" /> の素イデアル、<InlineMath math="\mathfrak{q}_1" /> を <InlineMath math="\mathfrak{p}_1" /> の上の素イデアルとする。このとき、<InlineMath math="\mathfrak{p}_2" /> の上の素イデアル <InlineMath math="\mathfrak{q}_2" /> で <InlineMath math="\mathfrak{q}_2 \subset \mathfrak{q}_1" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathfrak{p}_2 B_{\mathfrak{q}_1} \cap A = \mathfrak{p}_2" /> を示せば、Lemma 2.3-2 と Lemma 2.3-1 から主張が従う。左辺の <InlineMath math="0" /> でない元 <InlineMath math="x" /> を <InlineMath math="x = y/s" />（<InlineMath math="y \in \mathfrak{p}_2 B" />、<InlineMath math="s \in B \setminus \mathfrak{q}_1" />）と書く。</p>
                <p className="mt-2">Lemma 2.2-1 により <InlineMath math="y" /> は <InlineMath math="\mathfrak{p}_2" /> 上整なので、<InlineMath math="y" /> の最小多項式の係数 <InlineMath math="u_i" /> は <InlineMath math="\mathfrak{p}_2" /> に入る（Theorem 2.2-2）。<InlineMath math="s = y/x" /> の最小多項式の係数は <InlineMath math="v_i = u_i / x^i" /> で、<InlineMath math="s" /> は整だから <InlineMath math="v_i \in A" /> である（Corollary 2.2-1）。</p>
                <p className="mt-2"><InlineMath math="x \notin \mathfrak{p}_2" /> とすると、<InlineMath math="v_i x^i = u_i \in \mathfrak{p}_2" /> から <InlineMath math="v_i \in \mathfrak{p}_2" /> である。このとき <InlineMath math="s^r \in \mathfrak{p}_2 B \subset \mathfrak{p}_1 B \subset \mathfrak{q}_1" /> となり、<InlineMath math="s \notin \mathfrak{q}_1" /> に反する。よって <InlineMath math="x \in \mathfrak{p}_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下降定理により、整閉整域の上では、素イデアルの鎖が上下どちらの向きにも持ち上がります。第8章で次元を比べるときに使います。</p>

            <ContentBox type="example" title="Example 2.3-2 (下降定理の適用)">
                <p><InlineMath math="A = k[x^2, y]" />、<InlineMath math="B = k[x, y]" /> とする。<InlineMath math="A" /> は多項式環と同型なので整閉で、<InlineMath math="B" /> は <InlineMath math="A" /> 上整である。<InlineMath math="\mathfrak{q}_1 = (x - 1, y)" /> の下の <InlineMath math="\mathfrak{p}_1 = (x^2 - 1, y)" /> に含まれる <InlineMath math="\mathfrak{p}_2 = (y)" /> に対して、<InlineMath math="\mathfrak{q}_2 = (y) \subset \mathfrak{q}_1" /> がとれる。</p>
            </ContentBox>

            <p className="leading-relaxed">整閉性を外すと、下降定理は成り立たないことがあります。どのような場合に失敗するかを補足します。</p>

            <ContentBox type="remark" title="整閉性の必要性">
                <p>下の環が整閉でないときは、曲面の 2 点を貼り合わせたような例で、下向きの持ち上げができなくなります。貼り合わせた点では、上の点の選び方と曲線の枝が対応しなくなるからです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、上昇定理と下降定理を証明しました。次の節では、整閉包を具体的に計算し、その有限性を調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整拡大では、どの素イデアルの上にも素イデアルがあり、それらの間に包含関係はない。</li>
                    <li>上昇定理は整拡大で常に成り立つ。</li>
                    <li>下降定理は、下の環が整閉整域で上の環が整域なら成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
