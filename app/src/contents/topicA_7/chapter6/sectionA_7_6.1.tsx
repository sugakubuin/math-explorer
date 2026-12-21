import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function DiffieHellmanKeyExchange() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 4 章の最初で、公開鍵暗号の動機として、「初めて通信する相手と、安全に鍵を共有するには、どうすればよいか」という問題を述べました。公開鍵暗号を使えば、一方が使い捨ての共通鍵を作り、相手の公開鍵で暗号化して送れます。しかし、もっと直接的に、公開の通信路を流れる値だけから、2 人が同じ秘密の鍵を作る方法があります。それが、ディフィー＝ヘルマン鍵交換（Diffie–Hellman key exchange）で、1976 年に発表された、公開鍵暗号の出発点となった方式です。</p>

            <p className="leading-relaxed">この章では、暗号を部品として使う、さまざまなプロトコルを学びます。この節は、その最初として、鍵交換の構成と、盗聴者に対する安全性を示し、能動的な攻撃者（通信を書き換えられる攻撃者）の前では、鍵交換だけでは不十分であることを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鍵交換プロトコル</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (ディフィー＝ヘルマン鍵交換)">
                <p><InlineMath math="G" /> を、生成元 <InlineMath math="g" /> をもつ位数 <InlineMath math="q" /> の巡回群とする。<b>ディフィー＝ヘルマン鍵交換</b>は、次の手順である。</p>
                <p>(1) アリスは、一様な <InlineMath math="a \in \mathbb{Z}_q" /> を選び、<InlineMath math="A = g^a" /> をボブに送る。</p>
                <p>(2) ボブは、一様な <InlineMath math="b \in \mathbb{Z}_q" /> を選び、<InlineMath math="B = g^b" /> をアリスに送る。</p>
                <p>(3) アリスは <InlineMath math="K = B^a" />、ボブは <InlineMath math="K = A^b" /> を計算する。</p>
                <p>どちらも、共通の鍵 <InlineMath math="K = g^{ab}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (小さな素数での鍵交換)">
                <p><InlineMath math="p = 23" />、<InlineMath math="g = 5" />（<InlineMath math="\mathbb{Z}_{23}^{\times}" /> の生成元）とする。アリスが <InlineMath math="a = 6" />、ボブが <InlineMath math="b = 15" /> を選ぶと、<InlineMath math="A = 5^6 \bmod 23 = 8" />、<InlineMath math="B = 5^{15} \bmod 23 = 19" /> が交換される。</p>
                <p className="mt-2">アリスは <InlineMath math="19^6 \bmod 23 = 2" />、ボブは <InlineMath math="8^{15} \bmod 23 = 2" /> を計算し、共通の鍵 <InlineMath math="K = 2" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">盗聴者は、<InlineMath math="g^a" /> と <InlineMath math="g^b" /> を見ます。ここから、<InlineMath math="g^{ab}" /> を求められないだけでなく、<InlineMath math="g^{ab}" /> が、一様な群の元と区別できなければ、鍵として使えます。この要求は、まさに、DDH 問題の困難性が保証するものです。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (鍵交換の正確性と盗聴に対する安全性)">
                <p>ディフィー＝ヘルマン鍵交換は、2 人が同じ <InlineMath math="K = g^{ab}" /> を得るという意味で正確である。さらに、群 <InlineMath math="G" /> で DDH 問題が困難ならば、盗聴者から見て、<InlineMath math="K" /> は、<InlineMath math="G" /> の一様な元と識別できない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正確性：<InlineMath math="B^a = (g^b)^a = g^{ab} = (g^a)^b = A^b" /> である。</p>
                <p className="mt-2">安全性：盗聴者が見るのは、通信の記録 <InlineMath math="(A, B) = (g^a, g^b)" /> である。この記録と、鍵 <InlineMath math="K = g^{ab}" /> を合わせた組 <InlineMath math="(g^a, g^b, g^{ab})" /> は、DDH 問題の「本物の組」そのものである。一方、鍵を一様な群の元 <InlineMath math="g^z" /> に置き換えた組は、DDH 問題の「乱数の組」である。DDH 問題が困難なら、この 2 つを見分けられない。したがって、<InlineMath math="K" /> は、盗聴者から見て、一様な群の元と区別できない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この安全性の議論は、群が十分に大きいことを前提としています。群が小さければ、盗聴者が、全数探索で、離散対数を求められます。</p>

            <ContentBox type="example" title="Example 6.1-2 (小さな群は安全でない)">
                <p>Example 6.1-1 で、盗聴者は <InlineMath math="A = 8" /> を見る。<InlineMath math="5^1, 5^2, \ldots" /> を順に計算すると、</p>
                <BlockMath math="5,\ 2,\ 10,\ 4,\ 20,\ 8" />
                <p>となり、<InlineMath math="5^6 = 8" /> から <InlineMath math="a = 6" /> が分かる。すると、<InlineMath math="K = B^a = 19^6 = 2" /> を、自分で計算できる。法が 23 のような小さい素数だと、数回の計算で鍵が破れる。実際の鍵交換には、2048 ビット以上の素数（または楕円曲線）が必要である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中間者攻撃</h2>

            <p className="leading-relaxed">Theorem 6.1-1 は、盗聴者（通信を読むだけの攻撃者）に対する安全性でした。しかし、攻撃者が、通信を書き換えたり、差し替えたりできる場合、鍵交換だけでは、安全ではありません。鍵交換のプロトコルには、「相手が本当に目的の相手かどうか」を確かめる手段が、含まれていないからです。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (中間者攻撃)">
                <p>通信路を支配する攻撃者は、アリスとボブの通信を中継して、アリスとは鍵 <InlineMath math="K_A" />、ボブとは鍵 <InlineMath math="K_B" /> を、それぞれ別に共有できる。2 人は、攻撃者の存在に気づかず、攻撃者はすべての通信を読んで、書き換えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>攻撃者は、自分の秘密 <InlineMath math="m \in \mathbb{Z}_q" /> を選び、<InlineMath math="M = g^m" /> を作る。アリスが <InlineMath math="A = g^a" /> を送ったら、これを捨てて、<InlineMath math="M" /> をボブに送る。ボブが <InlineMath math="B = g^b" /> を送ったら、同様に捨てて、<InlineMath math="M" /> をアリスに送る。</p>
                <p className="mt-2">アリスは <InlineMath math="K_A = M^a = g^{ma}" />、ボブは <InlineMath math="K_B = M^b = g^{mb}" /> を、相手との鍵だと思って計算する。攻撃者は、アリスが送った <InlineMath math="A" /> から <InlineMath math="A^m = g^{am} = K_A" /> を、ボブが送った <InlineMath math="B" /> から <InlineMath math="B^m = g^{bm} = K_B" /> を、計算できる。以後、アリスの暗号文を <InlineMath math="K_A" /> で復号し、必要なら書き換えて、<InlineMath math="K_B" /> で暗号化してボブに送る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-3 (中間者攻撃の計算)">
                <p>Example 6.1-1 の設定で、攻撃者が <InlineMath math="m = 3" /> を選ぶ。<InlineMath math="M = 5^3 \bmod 23 = 10" /> である。アリスの <InlineMath math="A = 8" /> とボブの <InlineMath math="B = 19" /> を捨てて、双方に <InlineMath math="10" /> を送る。</p>
                <p className="mt-2">アリスは <InlineMath math="K_A = 10^6 \bmod 23 = 6" />、ボブは <InlineMath math="K_B = 10^{15} \bmod 23 = 5" /> を計算する。2 人の鍵は異なる。攻撃者は、<InlineMath math="A^m = 8^3 \bmod 23 = 6 = K_A" />、<InlineMath math="B^m = 19^3 \bmod 23 = 5 = K_B" /> と、両方の鍵を計算できる。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>Example 6.1-3 の中間者攻撃。攻撃者は、アリスの <InlineMath math="A = 8" /> とボブの <InlineMath math="B = 19" /> を捨てて、自分の <InlineMath math="M = 10" /> を双方に送る。アリスの鍵は <InlineMath math="K_A = 6" />、ボブの鍵は <InlineMath math="K_B = 5" /> で、攻撃者は両方を計算できる。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">中間者攻撃を防ぐには、公開値の出所を、認証する必要があります。たとえば、アリスとボブが、それぞれの署名鍵で、<InlineMath math="g^a" /> や <InlineMath math="g^b" /> に署名します。そうすれば、攻撃者は、署名を偽造できない限り、公開値を差し替えられません。</p>

            <ContentBox type="remark" title="認証つき鍵交換と、前方秘匿性">
                <p>TLS 1.3 では、サーバーが、鍵交換の公開値を含む通信の記録に、自分の署名鍵で署名して、中間者攻撃を防ぎます。この方式の大きな利点は、前方秘匿性（forward secrecy）です。鍵交換の秘密 <InlineMath math="a, b" /> を、通信のたびに新しく選び、通信が終わったら捨てれば、後からサーバーの長期の鍵が盗まれても、過去の通信は、復号できません。</p>
                <p className="mt-2">また、実装上の注意として、受け取った公開値が、位数 <InlineMath math="q" /> の部分群に属していることを、確認する必要があります。そうしないと、攻撃者が、位数の小さい部分群の元を送り込んで、鍵の一部を推測する、小部分群攻撃が成立します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ディフィー＝ヘルマン鍵交換の構成と、盗聴に対する安全性、そして中間者攻撃に弱いことを見ました。次の節では、「秘密を知っている」ことを、秘密を明かさずに証明する、ゼロ知識証明を扱います。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ディフィー＝ヘルマン鍵交換は、<InlineMath math="g^a" /> と <InlineMath math="g^b" /> を交換し、共通の鍵 <InlineMath math="g^{ab}" /> を得る（Definition 6.1-1）。</li>
                    <li>DDH 問題が困難なら、盗聴者から見て、鍵は一様な群の元と区別できない（Theorem 6.1-1）。</li>
                    <li>小さな群では、全数探索で離散対数が求まり、鍵が破られる（Example 6.1-2）。</li>
                    <li>能動的な攻撃者は、通信を中継して、両者と別々の鍵を共有できる。鍵交換だけでは、相手を認証できない（Proposition 6.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
