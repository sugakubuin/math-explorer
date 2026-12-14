import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalAndGaloisClosure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ガロアの基本定理は、ガロア拡大に対して、中間体と部分群の対応を与えるものでした。しかし <InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> のように、自然に現れる拡大の多くは正規でありません。</p>

            <p className="leading-relaxed">正規でない拡大を調べるには、まずそれを含む正規拡大に広げ、その中でガロア理論を使うのが定石です。この節では、そのような拡大のうち最小のものを構成します。以下、<InlineMath math="\Omega" /> は <InlineMath math="F" /> の代数閉包で、<InlineMath math="K" /> はその中間体とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規閉包</h2>

            <ContentBox type="definition" title="Definition 3.1-1 (正規閉包とガロア閉包)">
                <p><InlineMath math="F" /> 上正規な <InlineMath math="\Omega" /> の中間体で <InlineMath math="K" /> を含むもののうち、最小のものを <InlineMath math="K/F" /> の<b>正規閉包（normal closure）</b>という。<InlineMath math="K/F" /> が分離的なときは、<b>ガロア閉包（Galois closure）</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (3 乗根の拡大)">
                <p><InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> は正規でない。<InlineMath math="x^3 - 2" /> の残りの根 <InlineMath math="\omega \sqrt[3]{2}" />、<InlineMath math="\omega^2 \sqrt[3]{2}" />（<InlineMath math="\omega" /> は 1 の原始 3 乗根）を含まないからである。これらをすべて含む最小の体 <InlineMath math="\mathbb{Q}(\sqrt[3]{2}, \omega)" /> が正規閉包で、次数は <InlineMath math="6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">正規でないのは、ある元の共役の一部が <InlineMath math="K" /> に入っていないからです。そこで、足りない共役をすべて付け加えればよいことになります。次の定理は、この操作で最小の正規拡大が得られることを述べます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (正規閉包の存在と記述)">
                <p><InlineMath math="K/F" /> の正規閉包 <InlineMath math="N" /> は存在し、次のように書ける。</p>
                <BlockMath math="N = F \Big( \bigcup_{\sigma} \sigma(K) \Big)" />
                <p className="mt-2">ここで <InlineMath math="\sigma" /> は <InlineMath math="F" /> 上の埋め込み <InlineMath math="K \to \Omega" /> の全体を動く。<InlineMath math="[K : F]" /> が有限なら <InlineMath math="[N : F]" /> も有限である。また <InlineMath math="K/F" /> が分離的なら、<InlineMath math="N/F" /> はガロア拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の体を <InlineMath math="N_0" /> とする。<InlineMath math="\Omega" /> の <InlineMath math="F" /> 上の自己同型 <InlineMath math="\tau" /> は <InlineMath math="\tau \sigma(K)" /> を再び共役体に写すので <InlineMath math="\tau(N_0) \subset N_0" /> である。<InlineMath math="N_0" /> の元の最小多項式の根は、ある <InlineMath math="\tau" /> による像なので <InlineMath math="N_0" /> に入る。よって <InlineMath math="N_0" /> は正規である。</p>
                <p className="mt-2">正規な中間体 <InlineMath math="L \supset K" /> をとる。埋め込み <InlineMath math="\sigma" /> と <InlineMath math="\alpha \in K" /> に対して、<InlineMath math="\sigma(\alpha)" /> は <InlineMath math="\alpha" /> の最小多項式の根なので <InlineMath math="L" /> に入る。よって <InlineMath math="N_0 \subset L" /> で、<InlineMath math="N = N_0" /> である。</p>
                <p className="mt-2"><InlineMath math="[K : F]" /> が有限なら埋め込みは有限個で、各 <InlineMath math="\sigma(K)" /> は有限次なので <InlineMath math="N" /> も有限次である。<InlineMath math="K/F" /> が分離的なら、<InlineMath math="\sigma(K)" /> の元は分離的なので <InlineMath math="N/F" /> は分離的である（Corollary 2.2-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正規閉包を体の言葉で作ったので、群の言葉でも表しておきます。ガロア理論の対応では、体を大きくすることは部分群を小さくすることでした。共役な体をすべて合わせることは、共役な部分群の共通部分をとることにあたります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (正規閉包に対応する部分群)">
                <p><InlineMath math="L/F" /> を有限次ガロア拡大、<InlineMath math="G = \mathrm{Gal}(L/F)" />、<InlineMath math="H" /> を <InlineMath math="G" /> の部分群とする。<InlineMath math="K = L^H" /> の <InlineMath math="L" /> の中の正規閉包は、次の部分群の固定体である。</p>
                <BlockMath math="\mathrm{core}(H) = \bigcap_{g \in G} g H g^{-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規閉包は、<InlineMath math="K" /> を含み <InlineMath math="F" /> 上正規な <InlineMath math="L" /> の中間体のうち最小のものである。ガロアの基本定理（3-10 体論I の Theorem 5.3-1）と 3-10 体論I の Theorem 5.4-1 により、これは <InlineMath math="H" /> に含まれる <InlineMath math="G" /> の正規部分群のうち最大のものに対応する。<InlineMath math="\mathrm{core}(H)" /> は <InlineMath math="H" /> に含まれる正規部分群であり、<InlineMath math="H" /> に含まれる正規部分群 <InlineMath math="M" /> はすべての <InlineMath math="g" /> で <InlineMath math="M = g M g^{-1} \subset g H g^{-1}" /> を満たすので、<InlineMath math="\mathrm{core}(H)" /> に含まれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式により、正規閉包の次数は群の計算で求められます。4 乗根の拡大で確かめます。</p>

            <ContentBox type="example" title="Example 3.1-2 (4 乗根の拡大)">
                <p><InlineMath math="K = \mathbb{Q}(\sqrt[4]{2})" /> の共役体は <InlineMath math="\mathbb{Q}(i^k \sqrt[4]{2})" /> なので、正規閉包は <InlineMath math="N = \mathbb{Q}(\sqrt[4]{2}, i)" /> で <InlineMath math="[N : \mathbb{Q}] = 8" /> である。ガロア群は位数 <InlineMath math="8" /> の二面体群で、<InlineMath math="K" /> に対応する位数 <InlineMath math="2" /> の部分群 <InlineMath math="H" /> は正規でなく、<InlineMath math="\mathrm{core}(H)" /> は自明である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガロア閉包の応用</h2>

            <p className="leading-relaxed">正規閉包が便利なのは、有限次分離拡大を有限群の中に埋め込めることです。有限群の部分群は有限個なので、中間体も有限個しかありません。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (中間体の有限性)">
                <p><InlineMath math="K/F" /> を <InlineMath math="n" /> 次分離拡大、<InlineMath math="N" /> をそのガロア閉包とする。</p>
                <p className="mt-2">(1) <InlineMath math="K/F" /> の中間体は有限個である。</p>
                <p className="mt-2">(2) <InlineMath math="[N : F]" /> は <InlineMath math="n!" /> 以下で、<InlineMath math="\mathrm{Gal}(N/F)" /> は <InlineMath math="n" /> 次対称群の部分群と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K/F" /> の中間体は <InlineMath math="N/F" /> の中間体であり、基本定理により有限群 <InlineMath math="\mathrm{Gal}(N/F)" /> の部分群と対応する。よって有限個である。</p>
                <p className="mt-2">(2) <InlineMath math="G = \mathrm{Gal}(N/F)" /> は、<InlineMath math="n" /> 個の埋め込み <InlineMath math="\sigma : K \to N" /> の集合（Theorem 2.2-2）に左からの合成で作用する。<InlineMath math="g" /> がすべての <InlineMath math="\sigma" /> を固定すれば、<InlineMath math="g" /> は各 <InlineMath math="\sigma(K)" /> 上で恒等写像であり、Theorem 3.1-1 により <InlineMath math="N" /> 全体で恒等写像である。よって作用は忠実で、<InlineMath math="G" /> は <InlineMath math="n" /> 次対称群に埋め込める。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">中間体が有限個しかないことからは、原始元定理の別の証明が得られます。無限体の上では、有限個の真の部分空間で全体を覆えないからです。</p>

            <ContentBox type="example" title="Example 3.1-3 (原始元の存在)">
                <p><InlineMath math="F" /> が無限体で <InlineMath math="K/F" /> が有限次分離拡大とする。<InlineMath math="K" /> の真の中間体は有限個で、どれも <InlineMath math="K" /> の真の部分空間である。無限体上のベクトル空間は有限個の真の部分空間の合併にならないので、どの真の中間体にも入らない <InlineMath math="\theta \in K" /> があり、<InlineMath math="K = F(\theta)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">正規閉包は、拡大の「対称性を回復する」操作といえます。一度大きい体に移って群を使い、結果を元の体に持ち帰る、という使い方を整理します。</p>

            <ContentBox type="remark" title="ガロア閉包の使い方">
                <p>ガロアでない拡大 <InlineMath math="K/F" /> の問題は、ガロア閉包 <InlineMath math="N" /> をとり、<InlineMath math="K = N^H" /> と書いて群 <InlineMath math="G" /> とその部分群 <InlineMath math="H" /> の問題に翻訳するのが定石です。埋め込み <InlineMath math="K \to N" /> は剰余類 <InlineMath math="G/H" /> と 1 対 1 に対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、正規閉包を構成し、群との関係と応用を調べました。次の節では、2 つの拡大を合わせた合成体を考えます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規閉包は、<InlineMath math="K" /> の共役体すべてを合成した体である。</li>
                    <li>ガロア拡大の中では、正規閉包は <InlineMath math="\mathrm{core}(H)" /> の固定体に対応する。</li>
                    <li>有限次分離拡大の中間体は有限個で、ガロア閉包の次数は <InlineMath math="n!" /> 以下である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
