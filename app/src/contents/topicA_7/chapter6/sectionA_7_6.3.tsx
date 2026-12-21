import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SigmaProtocolsAndFiatShamir() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節のグラフ同型のプロトコルと、第 5 章のシュノア識別プロトコルは、どちらも、「コミットメント、チャレンジ、応答」という 3 回のやりとりでした。そして、どちらも、完全性、特別健全性（同じコミットメントへの 2 つの応答から、秘密が取り出せる）、正直な検証者に対するゼロ知識性という、同じ 3 つの性質をもっていました。この共通の構造を、Σプロトコルと呼びます。</p>

            <p className="leading-relaxed">この節では、Σプロトコルを一般的に定義し、離散対数の等しさを示すチャウム＝ペダーセンのプロトコルを、もう 1 つの例として構成します。そのうえで、第 5 章のシュノア署名を一般化した、フィアット＝シャミア変換により、対話なしの証明（非対話ゼロ知識証明）を得ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">Σプロトコル</h2>

            <ContentBox type="definition" title="Definition 6.3-1 (Σプロトコル)">
                <p>命題 <InlineMath math="x" />（と証人 <InlineMath math="w" />）に対する<b>Σプロトコル</b>は、次の 3 回のやりとりと、検証の条件からなる。</p>
                <p>(1) 証明者が、コミットメント <InlineMath math="a" /> を送る。</p>
                <p>(2) 検証者が、一様なチャレンジ <InlineMath math="c" /> を送る。</p>
                <p>(3) 証明者が、応答 <InlineMath math="z" /> を返す。</p>
                <p>検証者は、<InlineMath math="(x, a, c, z)" /> から、受理か棄却かを決める。次の 3 つの性質を満たす。</p>
                <p>(i) 完全性：正直な証明者は、必ず受理される。</p>
                <p>(ii) 特別健全性：同じ <InlineMath math="a" /> に対する、異なる <InlineMath math="c \ne c'" /> の 2 つの受理される応答 <InlineMath math="z, z'" /> から、証人 <InlineMath math="w" /> が求まる。</p>
                <p>(iii) 正直な検証者に対するゼロ知識性：<InlineMath math="(a, c, z)" /> を、証人なしで再現するシミュレータが存在する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (シュノア識別プロトコル)">
                <p>第 5 章のシュノア識別プロトコルは、<InlineMath math="a = R = g^k" />、<InlineMath math="c" />、<InlineMath math="z = s = k + cx" /> の 3 回のやりとりで、検証は <InlineMath math="g^s = R y^c" /> である。Theorem 5.5-1 で、3 つの性質を確かめた。したがって、シュノア識別プロトコルは、Σプロトコルである。命題は「<InlineMath math="y = g^x" /> となる <InlineMath math="x" /> を知っている」で、証人は <InlineMath math="x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Σプロトコルの枠組みで、もっと複雑な命題も、証明できます。次に紹介するのは、2 つの離散対数が等しいこと、つまり、<InlineMath math="A = g^x" /> と <InlineMath math="B = h^x" /> に現れる指数 <InlineMath math="x" /> が、同じであることの証明です。これは、「同じ秘密鍵で、2 つの値が作られた」ことを示すのに使われます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (チャウム＝ペダーセンのプロトコル)">
                <p>位数 <InlineMath math="q" /> の巡回群 <InlineMath math="G" /> の元 <InlineMath math="g, h, A, B" /> について、<InlineMath math="A = g^x" />、<InlineMath math="B = h^x" /> となる <InlineMath math="x" /> を知っていることの証明を、次の 3 回のやりとりで行う。</p>
                <p>(1) 証明者は、一様な <InlineMath math="k" /> を選び、<InlineMath math="R_1 = g^k" />、<InlineMath math="R_2 = h^k" /> を送る。</p>
                <p>(2) 検証者は、一様な <InlineMath math="c \in \mathbb{Z}_q" /> を送る。</p>
                <p>(3) 証明者は、<InlineMath math="s = k + cx \bmod q" /> を返す。</p>
                <p>検証者は、</p>
                <BlockMath math="g^s = R_1 A^c, \qquad h^s = R_2 B^c" />
                <p>の両方が成り立つなら、受理する。このプロトコルは、Σプロトコルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全性：<InlineMath math="g^s = g^{k + cx} = g^k (g^x)^c = R_1 A^c" /> で、<InlineMath math="h^s = h^k (h^x)^c = R_2 B^c" /> も同様である。</p>
                <p className="mt-2">特別健全性：同じ <InlineMath math="(R_1, R_2)" /> に対する、<InlineMath math="c \ne c'" /> の 2 つの応答 <InlineMath math="s, s'" /> について、<InlineMath math="g^{s - s'} = A^{c - c'}" /> と <InlineMath math="h^{s - s'} = B^{c - c'}" /> が成り立つ。<InlineMath math="x = (s - s')(c - c')^{-1} \bmod q" /> とおくと、<InlineMath math="g^x = A" /> かつ <InlineMath math="h^x = B" /> となり、同じ <InlineMath math="x" /> が取り出せる。</p>
                <p className="mt-2">ゼロ知識性：シミュレータは、<InlineMath math="c, s" /> を一様に選び、<InlineMath math="R_1 = g^s A^{-c}" />、<InlineMath math="R_2 = h^s B^{-c}" /> とする。本物のやりとりでも、<InlineMath math="c, s" /> は一様で、<InlineMath math="R_1, R_2" /> は、この式で決まる。したがって、分布は一致し、シミュレータは <InlineMath math="x" /> を使わない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明を、小さな群で計算してみます。<InlineMath math="g" /> と <InlineMath math="h" /> を、同じ位数 11 の部分群から選びます。</p>

            <ContentBox type="example" title="Example 6.3-2 (チャウム＝ペダーセンの 1 回のやりとり)">
                <p><InlineMath math="p = 23" />、<InlineMath math="g = 4" />、<InlineMath math="h = 18" />（どちらも位数 11 の部分群の元）、秘密 <InlineMath math="x = 6" /> とする。<InlineMath math="A = 4^6 = 2" />、<InlineMath math="B = 18^6 \bmod 23 = 8" /> である。</p>
                <p className="mt-2">証明者が <InlineMath math="k = 4" /> を選ぶと、<InlineMath math="R_1 = 4^4 = 3" />、<InlineMath math="R_2 = 18^4 \bmod 23 = 4" /> を送る。検証者が <InlineMath math="c = 2" /> を送ると、<InlineMath math="s = 4 + 2 \cdot 6 = 16 \equiv 5 \pmod{11}" /> を返す。</p>
                <p className="mt-2">検証：<InlineMath math="g^s = 4^5 = 12" /> と <InlineMath math="R_1 A^c = 3 \cdot 4 = 12" /> は一致し、<InlineMath math="h^s = 18^5 \bmod 23 = 3" /> と <InlineMath math="R_2 B^c = 4 \cdot 64 \bmod 23 = 3" /> も一致する。受理される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィアット＝シャミア変換</h2>

            <p className="leading-relaxed">Σプロトコルは、検証者が、一様なチャレンジを送るので、対話が必要です。しかし、第 5 章のシュノア署名のように、チャレンジを、ハッシュ値で置き換えれば、対話なしの証明が得られます。この一般的な変換が、フィアット＝シャミア変換です。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (フィアット＝シャミア変換)">
                <p>命題 <InlineMath math="x" /> に対する Σプロトコルと、ハッシュ関数 <InlineMath math="H" /> から、<b>フィアット＝シャミア変換</b>は、非対話の証明を次のとおり作る。証明者は、コミットメント <InlineMath math="a" /> を作り、チャレンジを</p>
                <BlockMath math="c = H(x \,\|\, a)" />
                <p>とし、応答 <InlineMath math="z" /> を計算して、証明 <InlineMath math="\pi = (a, z)" /> を出力する。検証者は、<InlineMath math="c = H(x \| a)" /> を計算して、Σプロトコルの検証を行う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (非対話のシュノアの証明)">
                <p>Example 5.5-1 の設定（<InlineMath math="g = 4" />、<InlineMath math="y = 2" />、秘密 <InlineMath math="x = 6" />、<InlineMath math="q = 11" />）で、<InlineMath math="k = 4" /> とし、<InlineMath math="R = 3" /> を作る。<InlineMath math="H(y \| R) = 9" /> と仮定すると、<InlineMath math="c = 9" />、<InlineMath math="s = 4 + 9 \cdot 6 = 58 \equiv 3 \pmod{11}" /> である。証明は <InlineMath math="(R, s) = (3, 3)" /> となる。</p>
                <p className="mt-2">検証では、<InlineMath math="g^s = 4^3 = 18" /> と、<InlineMath math="R y^c = 3 \cdot 2^9 = 3 \cdot 512 \equiv 3 \cdot 6 = 18 \pmod{23}" /> が一致し、受理される。</p>
            </ContentBox>

            <p className="leading-relaxed">変換後の証明が、ゼロ知識性をもつことは、ランダムオラクルモデルで示せます。シミュレータは、ハッシュオラクルの応答を、自分で決める（プログラムする）ことができます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (フィアット＝シャミア変換の性質)">
                <p>Σプロトコルにフィアット＝シャミア変換を施した非対話の証明は、完全性をもつ。さらに、ランダムオラクルモデルで、ゼロ知識性をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全性：正直な証明者が作る <InlineMath math="(a, c, z)" /> は、<InlineMath math="c = H(x \| a)" /> のもとで、Σプロトコルの検証に通るので、検証者は受理する。</p>
                <p className="mt-2">ゼロ知識性：シミュレータは、証人を知らずに証明を作る。Σプロトコルのシミュレータを使って、<InlineMath math="(a, c, z)" /> を作る（<InlineMath math="c" /> と <InlineMath math="z" /> を先に選び、<InlineMath math="a" /> を決める）。そして、ランダムオラクルを、<InlineMath math="H(x \| a) = c" /> となるように、プログラムする。もし、この入力 <InlineMath math="(x \| a)" /> が、すでにオラクルに問い合わせられていたら、失敗する。しかし、<InlineMath math="a" /> は十分に大きな集合から一様に選ばれるので、この確率は無視できる。プログラムされたオラクルは、一様なランダムな関数と、見分けがつかない。したがって、シミュレータの出力は、本物の証明と見分けがつかない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="命題をハッシュに含める理由と、実用">
                <p>フィアット＝シャミア変換では、ハッシュに、コミットメント <InlineMath math="a" /> だけでなく、証明する命題 <InlineMath math="x" /> も含める必要があります。含めないと、攻撃者が、先に <InlineMath math="(a, c, z)" /> を作り、その後で、検証が通るような命題 <InlineMath math="x" /> を、後付けで作れることがあります。実際に、命題を含めなかったために、現実のシステムが攻撃された事例があります。</p>
                <p className="mt-2">非対話ゼロ知識証明は、署名（シュノア署名）、電子投票、そして、暗号通貨のプライバシー保護（zk-SNARK など、証明が短く、検証が速い方式）に使われています。Σプロトコルは、これらの方式の、基本的な部品です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、Σプロトコルとフィアット＝シャミア変換を扱いました。次の節では、暗号の別の基本的な道具である、秘密分散を学びます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>Σプロトコルは、3 回のやりとりで、完全性、特別健全性、ゼロ知識性をもつ（Definition 6.3-1）。シュノア識別プロトコルはその例である。</li>
                    <li>チャウム＝ペダーセンのプロトコルは、2 つの離散対数が等しいことを示す Σプロトコルである（Theorem 6.3-1）。</li>
                    <li>フィアット＝シャミア変換は、チャレンジを <InlineMath math="H(x \| a)" /> で置き換えて、非対話の証明を作る（Definition 6.3-2）。</li>
                    <li>変換後の証明は、完全性をもち、ランダムオラクルモデルでゼロ知識性をもつ（Theorem 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
